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

// Title, description and favicon come from Settings → General in the admin panel,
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
        keywords: 'furniture, home decor, sofa, bed, dining, Pakistan',
        ...(settings.faviconUrl && { icons: { icon: settings.faviconUrl } }),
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
            </body>
        </html>
    );
}