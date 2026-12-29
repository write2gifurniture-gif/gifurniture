import './globals.css';
import { EB_Garamond, Manrope, Jost } from 'next/font/google';
import { CartProvider } from './store/cartContext';
import { AuthProvider } from './store/authContext';
import { NavMenuProvider } from './store/navMenuContext';
import { FavoritesProvider } from './store/favoritesContext';
import { getHeaderMenuItems, getSidebarMenuItems } from '@/lib/getHeaderMenu';
import { getSiteSettings } from '..//lib/getSiteSettings';
import { SiteSettingsProvider } from './store/siteSettingsContext';
import NextTopLoader from 'nextjs-toploader';

// All three are variable fonts: omitting `weight` downloads one file per font
// instead of one file per weight.
const ebGaramond = EB_Garamond({
    subsets: ['latin'],
    variable: '--font-eb-garamond',
    display: 'swap',
});

const manrope = Manrope({
    subsets: ['latin'],
    variable: '--font-manrope',
    display: 'swap',
});

const jost = Jost({
    subsets: ['latin'],
    variable: '--font-jost',
    display: 'swap',
    preload: false, // only used by the admin panel, so don't preload it on storefront pages
});

// Menus and site settings are purged on save via revalidateTag('menus', { expire: 0 }) /
// revalidateTag('site-settings', { expire: 0 }), so this is only a safety-net refresh.
export const revalidate = 300;

// Title and description come from Settings (favicon is the official logo in public/favicon-*.png) → General in the admin panel,
// so renaming the store there updates every browser tab title.
export async function generateMetadata() {
    const settings = await getSiteSettings();
    const storeName = settings.storeName || 'GIFurniture';
    return {
        title: {
            default: `${storeName} | Premium Furniture`,
            template: `%s | ${storeName}`,
        },
        description: `Shop premium, handcrafted furniture from ${storeName}.`,
        keywords: 'furniture, home decor, sofa, bed, dining, Pakistan, Lahore', metadataBase: new URL('https://www.gifurniture.store'), alternates: { canonical: '/' }, openGraph: { type: 'website', locale: 'en_PK', url: 'https://www.gifurniture.store', siteName: storeName, title: `${storeName} | Premium Furniture in Lahore, Pakistan`, description: `Shop premium, handcrafted furniture from ${storeName} in Lahore, Pakistan.` }, twitter: { card: 'summary_large_image', title: `${storeName} | Premium Furniture`, description: `Shop premium, handcrafted furniture from ${storeName} in Lahore, Pakistan.` }, robots: { index: true, follow: true }, verification: { google: 'L_sQAhR7xaOMcYPCH3MaURReoaatcczdV6QzMzF5hHg' },         metadataBase: new URL('https://www.gifurniture.store'),         alternates: { canonical: '/' },         openGraph: { type: 'website', locale: 'en_PK', url: 'https://www.gifurniture.store', siteName: storeName, title: `${storeName} | Premium Furniture in Lahore, Pakistan`, description: `Shop premium, handcrafted furniture from ${storeName} in Lahore, Pakistan.` },         twitter: { card: 'summary_large_image', title: `${storeName} | Premium Furniture`, description: `Shop premium, handcrafted furniture from ${storeName} in Lahore, Pakistan.` },         robots: { index: true, follow: true }, verification: { google: 'L_sQAhR7xaOMcYPCH3MaURReoaatcczdV6QzMzF5hHg' },
        icons: { icon: [{ url: '/favicon-512.png?v=20261229c', sizes: '512x512', type: 'image/png' }, { url: '/favicon-192.png?v=20261229c', sizes: '192x192', type: 'image/png' }, { url: '/favicon-32.png?v=20261229c', sizes: '32x32', type: 'image/png' }], apple: '/favicon-192.png?v=20261229c', shortcut: '/favicon-32.png?v=20261229c' }, verification: { other: { 'p:domain_verify': '0651304073d71ce25025b0ecbd177490' } },
    };
}

export default async function RootLayout({ children }) {
    const [headerNavItems, sidebarNavItems, settings] = await Promise.all([
        getHeaderMenuItems(),
        getSidebarMenuItems(),
        getSiteSettings(),
    ]);


    return (
        <html
            lang="en"
            className={`scroll-smooth ${ebGaramond.variable} ${manrope.variable} ${jost.variable}`}
            suppressHydrationWarning
        >
            <body className="bg-surface text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
                <NextTopLoader color="#000000" showSpinner={false} height={3} />
                <SiteSettingsProvider  settings={settings}>
                    <AuthProvider>
                        <CartProvider>
                            <FavoritesProvider>
                                <NavMenuProvider items={headerNavItems} sidebarItems={sidebarNavItems}>
                                    {children}
                                </NavMenuProvider>
                            </FavoritesProvider>
                        </CartProvider>
                    </AuthProvider>
                </SiteSettingsProvider>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FurnitureStore', name: 'GI Furniture', url: 'https://www.gifurniture.store', email: 'write2gifurniture@gmail.com', address: { '@type': 'PostalAddress', streetAddress: 'Plaza No. 3, Near Waleed Super Store, Saeed Road, Canal Bank, Fateh Garh', addressLocality: 'Lahore', addressCountry: 'PK' }, sameAs: ['https://www.facebook.com/gifurniturepk/', 'https://www.instagram.com/gifurniturepk/', 'https://www.tiktok.com/@gifurniturepk', 'https://www.youtube.com/@gifurniturepk', 'https://www.linkedin.com/company/gifurniturepk', 'https://www.pinterest.com/gifurniturepk/'], telephone: '+92-324-4307808', openingHours: 'Mo-Sa 11:30-22:00' }) }} /></body>
        </html>
    );
}
