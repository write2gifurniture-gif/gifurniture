import '../globals.css';
import { getSiteSettings } from '@/lib/getSiteSettings';
import { SiteSettingsProvider } from '../store/siteSettingsContext';
import { buildThemeCss, buildGoogleFontsHref } from '@/lib/theme';
import LayoutWrapper from '../_components/LayoutWrapper';
import RecentPurchasePopup from '../_components/RecentPurchasePopup';
import ScrollAnimations from '../_components/ScrollAnimations';
import CategorySidebar from '../_components/CategorySidebar';
import WhatsAppFloatingButton from '../_components/WhatsAppFloatingButton'; import { FaInstagram, FaPinterest, FaWhatsapp } from 'react-icons/fa';

export const revalidate = 300;

export default async function PublicLayout({ children }) {
    const settings = await getSiteSettings();
    const themeCss = buildThemeCss(settings.theme, settings.typography);
    const fontHref = buildGoogleFontsHref(settings.typography);

    return (
        <SiteSettingsProvider settings={settings}>
            {themeCss && (
                <style
                    id="storefront-theme"
                    dangerouslySetInnerHTML={{ __html: themeCss }}
                />
            )}
            {fontHref && (
                <link rel="stylesheet" href={fontHref} precedence="theme-fonts" />
            )}

            {/* Main layout container - full viewport height */}
            <div className="flex flex-col overflow-hidden h-screen storefront-theme bg-white text-on-surface">
                <LayoutWrapper>
                    <RecentPurchasePopup />
                    <main className="h-full flex flex-col overflow-hidden">
                        <ScrollAnimations />

                        {/* Flex container that takes full height */}
                        <div className="flex flex-1 overflow-hidden">
                            {/* Sidebar - scrollable */}
                            <aside className="hidden lg:block w-60 flex-shrink-0 border-r border-secondary/10 overflow-y-auto h-full">
                                <CategorySidebar />
                            </aside>
                            {children}
                            <WhatsAppFloatingButton />
                        </div>
                    <footer className="flex items-center justify-between gap-4 px-4 md:px-8 py-3 bg-[#171310] text-white/80 text-xs border-t border-[#b98a3e]/40"><span>© 2026 GI Furniture — Luxury Living</span><span className="flex items-center gap-4"><a href="https://www.instagram.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on Instagram" title="GI Furniture (@gifurniturepk) on Instagram" className="hover:text-[#d4af6a] transition-colors"><FaInstagram size={18} /></a><a href="https://www.pinterest.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on Pinterest" title="GI Furniture (@gifurniturepk) on Pinterest" className="hover:text-[#d4af6a] transition-colors"><FaPinterest size={18} /></a><a href="https://wa.me/923244307808" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on WhatsApp" title="GI Furniture (@gifurniturepk) on WhatsApp" className="hover:text-[#d4af6a] transition-colors"><FaWhatsapp size={18} /></a></span></footer></main>
                </LayoutWrapper>
            </div>
        </SiteSettingsProvider>
    );
}
