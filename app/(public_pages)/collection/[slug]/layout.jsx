import { SITE_URL, cleanText, getSeoCollection, truncate } from '@/lib/seoData';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = await getSeoCollection(slug);
  if (!collection) return { title: 'Collection', robots: { index: false, follow: true } };
  const name = cleanText(collection.name, 'Furniture Collection');
  const description = truncate(collection.description, 160) || `Shop ${name} at GI Furniture in Lahore, Pakistan. Premium handcrafted furniture with delivery.`;
  const url = `${SITE_URL}/collection/${slug}`;
  const image = typeof collection.image === 'string' && collection.image.startsWith('http') ? collection.image : undefined;
  return {
    title: name,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: 'GI Furniture', title: `${name} | GI Furniture`, description, images: image ? [{ url: image, alt: name }] : undefined },
    twitter: { card: 'summary_large_image', title: `${name} | GI Furniture`, description, images: image ? [image] : undefined },
  };
}

export default function CollectionLayout({ children }) {
  return children;
}
