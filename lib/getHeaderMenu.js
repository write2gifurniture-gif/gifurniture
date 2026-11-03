import { unstable_cache } from 'next/cache';
import client from '@/lib/sanityClient';

// ── Static fallback nav (used if DB fetch fails or no header menu assigned) ──
export const FALLBACK_NAV_ITEMS = [
  { id: 'f-home',    title: 'Home',         url: '/',                        children: [] },
  { id: 'f-shop',    title: 'Shop',         url: '/collection/all',          children: [] },
  { id: 'f-new',     title: 'New Arrivals', url: '/collection/new-arrivals', children: [] },
  { id: 'f-about',   title: 'About',        url: '/about',                   children: [] },
  { id: 'f-contact', title: 'Contact',      url: '/contact',                 children: [] },
];

// Fetches the header and sidebar menus in a single Sanity query. Cached in the
// Next.js data cache (tagged 'menus'); the admin menu routes call
// revalidateTag('menus', { expire: 0 }) on every save so edits show up immediately.
const getMenusByPosition = unstable_cache(
  async () => {
    try {
      return await client.fetch(`{
        "header": *[_type == "menu" && position == "header"][0].items,
        "sidebar": *[_type == "menu" && position == "sidebar"][0].items
      }`);
    } catch (error) {
      console.error('Error fetching menus:', error);
      return { header: null, sidebar: null };
    }
  },
  ['nav-menus'],
  { tags: ['menus'], revalidate: 300 }
);

// Items of the menu assigned to the 'header' position, server-side, so pages
// render with the real nav on first paint (no client flash).
export async function getHeaderMenuItems() {
  const { header } = await getMenusByPosition();
  return header?.length ? header : FALLBACK_NAV_ITEMS;
}

// Items of the menu assigned to the 'sidebar' position, or null when no menu
// is assigned there (the storefront sidebar then falls back to the header menu).
export async function getSidebarMenuItems() {
  const { sidebar } = await getMenusByPosition();
  return sidebar?.length ? sidebar : null;
}
