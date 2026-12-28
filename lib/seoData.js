import { publicClient } from './sanityClientPublic';

export const SITE_URL = 'https://www.gifurniture.store';
export const SITE_NAME = 'GI Furniture';

export function slugValue(slug) {
  if (!slug) return '';
  return typeof slug === 'string' ? slug : slug.current || '';
}

export function cleanText(value, fallback = '') {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  return text || fallback;
}

export function truncate(value, max = 160) {
  const text = cleanText(value);
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}

async function safeFetch(query, params = {}) {
  try {
    return await publicClient.fetch(query, params, { next: { revalidate: 3600 } });
  } catch {
    return null;
  }
}

export async function getSeoProduct(slug) {
  return safeFetch(
    `*[_type == "product" && slug == $slug][0]{title, slug, price, compareAtPrice, description, images, productType, _updatedAt, "collection": *[_type == "collection" && (_id == ^.collectionId || _id == ^.collectionId._ref)][0]{name, slug}}`,
    { slug }
  );
}

export async function getSeoCollection(slug) {
  return safeFetch(
    `*[_type == "collection" && slug == $slug][0]{name, slug, description, image, _updatedAt}`,
    { slug }
  );
}

export async function getSitemapEntries() {
  const data = await safeFetch(`{
    "products": *[_type == "product" && defined(slug)]{slug, _updatedAt},
    "collections": *[_type == "collection" && defined(slug)]{slug, _updatedAt}
  }`);
  return data || { products: [], collections: [] };
}
