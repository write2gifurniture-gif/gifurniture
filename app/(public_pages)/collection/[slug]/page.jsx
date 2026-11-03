// app/(public_pages)/collection/[slug]/page.jsx
// Server Component — ISR for public collection pages.
// Pre-rendered as static HTML and served from the edge/CDN.
// Revalidates every 5 minutes.

import { notFound } from 'next/navigation';
import { publicClient } from '@/lib/sanityClientPublic';
import CollectionClient from './CollectionClient';

export const revalidate = 300; // ISR: revalidate cached collection pages every 5 minutes
export const dynamicParams = true;

const PAGE_SIZE = 20;

// Virtual collections that list every active product (used by the default nav).
const ALL_PRODUCT_SLUGS = {
  all: 'All Products',
  'new-arrivals': 'New Arrivals',
};

// Fields CollectionClient's mapProduct and client-side filters rely on.
const LISTING_PROJECTION = `{
  _id, title, slug, price, compareAtPrice, productType, sizes, colors, status,
  "createdAt": _createdAt,
  "images": images[0...1],
  reviewCount, reviewAvg
}`;

// Pre-render the top 100 collections at build time.
export async function generateStaticParams() {
  try {
    const collections = await publicClient.fetch(`*[_type == "collection" && defined(slug)][0...100]{slug}`);
    return [
      ...Object.keys(ALL_PRODUCT_SLUGS).map((slug) => ({ slug })),
      ...collections.map((c) => ({ slug: c.slug })),
    ];
  } catch (error) {
    console.error('Failed to generate static params for collections:', error);
    return [];
  }
}

async function getCollection(slug) {
  const normalized = decodeURIComponent(slug).toLowerCase();
  if (ALL_PRODUCT_SLUGS[normalized]) {
    return { _id: null, name: ALL_PRODUCT_SLUGS[normalized], slug: normalized };
  }
  // Match by slug, or by name for older menu links (same as the previous client lookup).
  return publicClient.fetch(
    `*[_type == "collection" && (slug == $slug || lower(name) == $slug)][0]{_id, name, slug}`,
    { slug: normalized }
  );
}

// Products, total count and filter metadata in a single round trip.
async function getCollectionData(collectionId) {
  const where = collectionId
    ? '_type == "product" && status == "active" && collectionId == $collectionId'
    : '_type == "product" && status == "active"';

  const data = await publicClient.fetch(
    `{
      "products": *[${where}] | order(_createdAt desc) [0...${PAGE_SIZE}]${LISTING_PROJECTION},
      "total": count(*[${where}]),
      "types": array::unique(*[${where}].productType),
      "sizes": array::unique(*[${where}].sizes[]),
      "minPrice": math::min(*[${where}].price),
      "maxPrice": math::max(*[${where}].price)
    }`,
    collectionId ? { collectionId } : {}
  );

  const hasPrices = data.minPrice != null && data.maxPrice != null;
  return {
    products: data.products || [],
    total: data.total || 0,
    filters: {
      types: (data.types || []).filter(Boolean).sort(),
      sizes: (data.sizes || []).filter(Boolean),
      priceRange: hasPrices ? { min: data.minPrice, max: data.maxPrice } : { min: 0, max: 10000 },
    },
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  return { title: collection?.name || 'Collection' };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;

  const collection = await getCollection(slug);
  if (!collection) notFound();

  const { products, total, filters } = await getCollectionData(collection._id);

  return (
    <CollectionClient
      slug={slug}
      collection={collection}
      initialProducts={products}
      total={total}
      hasMore={total > products.length}
      filters={filters}
    />
  );
}
