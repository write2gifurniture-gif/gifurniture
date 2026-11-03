import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import client from '@/lib/sanityClient';
import { slugify } from '@/lib/slugify';

/**
 * POST /api/products/[id]/duplicate
 *
 * Duplicates a product as a draft. All fields are copied except Sanity system
 * fields (_id, _rev, _createdAt, _updatedAt, _type). The duplicate receives a
 * unique slug and is created with status = "draft" so it stays hidden from the
 * storefront until the admin opens it, edits as needed, and publishes it
 * (sets status to "active").
 */
export async function POST(request, { params }) {
  try {
    const { id } = await params;

    const existing = await client.fetch(
      `*[_type == "product" && _id == $id][0]`,
      { id }
    );

    if (!existing) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    // Build a unique slug for the duplicate (title-copy, title-copy-2, ...)
    const baseSlug = existing.slug || slugify(existing.title || 'product');
    let newSlug = `${baseSlug}-copy`;
    let counter = 2;
    while (
      await client.fetch(`*[_type == "product" && slug == $slug][0]{_id}`, {
        slug: newSlug,
      })
    ) {
      newSlug = `${baseSlug}-copy-${counter}`;
      counter += 1;
    }

    // Strip Sanity system fields; keep every other field as-is.
    const { _id, _rev, _createdAt, _updatedAt, _type, ...rest } = existing;

    const duplicate = await client.create({
      _type: 'product',
      ...rest,
      title: `${existing.title || 'Product'} (Copy)`,
      slug: newSlug,
      status: 'draft', // kept in draft until the admin publishes it
      // Reviews belong to the original product; the copy starts fresh.
      reviewCount: 0,
      reviewAvg: 0,
    });

    // Purge ISR cache so the new draft is reflected immediately.
    revalidateTag('products', { expire: 0 });

    return NextResponse.json(
      { success: true, product: duplicate },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error duplicating product:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
