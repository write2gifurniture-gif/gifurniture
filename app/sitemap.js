import { SITE_URL, getSitemapEntries, slugValue } from '@/lib/seoData';

export const revalidate = 3600;

export default async function sitemap() {
  const { products = [], collections = [] } = await getSitemapEntries();
  const now = new Date();
  const staticPages = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];
  const collectionPages = collections
    .map((item) => slugValue(item.slug))
    .filter(Boolean)
    .map((slug) => ({
      url: `${SITE_URL}/collection/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));
  const productPages = products
    .map((item) => ({ slug: slugValue(item.slug), updatedAt: item._updatedAt }))
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${SITE_URL}/product/${item.slug}`,
      lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.9,
    }));
  return [...staticPages, ...collectionPages, ...productPages];
}
