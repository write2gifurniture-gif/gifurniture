// Custom next/image loader: let Sanity CDN resize/format images
// instead of Vercel Image Optimization (Hobby limit / 402).
export default function sanityLoader({ src, width, quality }) {
  if (!src.includes('cdn.sanity.io')) return src;
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('q', String(quality || 75));
  url.searchParams.set('fit', 'max');
  return url.toString();
}
