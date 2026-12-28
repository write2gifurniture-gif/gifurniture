import { SITE_URL, cleanText, getSeoProduct, slugValue, truncate } from '@/lib/seoData';

function productImage(product) {
  const image = Array.isArray(product?.images) ? product.images[0] : '';
  return typeof image === 'string' && image.startsWith('http') ? image : undefined;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getSeoProduct(slug);
  if (!product) return { title: 'Product', robots: { index: false, follow: true } };
  const title = cleanText(product.title, 'Furniture');
  const description = truncate(product.description, 160) || `Buy ${title} from GI Furniture in Lahore, Pakistan. Premium handcrafted furniture with delivery.`;
  const url = `${SITE_URL}/product/${slug}`;
  const image = productImage(product);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: 'GI Furniture', title: `${title} | GI Furniture`, description, images: image ? [{ url: image, alt: title }] : undefined },
    twitter: { card: 'summary_large_image', title: `${title} | GI Furniture`, description, images: image ? [image] : undefined },
  };
}

export default async function ProductLayout({ children, params }) {
  const { slug } = await params;
  const product = await getSeoProduct(slug);
  const schemas = [];
  if (product) {
    const title = cleanText(product.title, 'Furniture');
    const url = `${SITE_URL}/product/${slug}`;
    const image = productImage(product);
    const price = Number(product.price);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: title,
      description: cleanText(product.description) || title,
      image: image ? [image] : undefined,
      brand: { '@type': 'Brand', name: 'GI Furniture' },
      category: product.collection?.name || product.productType || undefined,
      offers: price > 0 ? { '@type': 'Offer', url, priceCurrency: 'PKR', price, availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'GI Furniture' } } : undefined,
    });
    const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }];
    const collectionSlug = slugValue(product.collection?.slug);
    if (collectionSlug) items.push({ '@type': 'ListItem', position: 2, name: product.collection.name, item: `${SITE_URL}/collection/${collectionSlug}` });
    items.push({ '@type': 'ListItem', position: items.length + 1, name: title, item: url });
    schemas.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items });
  }
  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      {children}
    </>
  );
}
