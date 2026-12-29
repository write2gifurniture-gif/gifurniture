import '../globals.css';
import { getSiteSettings } from '@/lib/getSiteSettings';
import { SiteSettingsProvider } from '../store/siteSettingsContext';
import { buildThemeCss, buildGoogleFontsHref } from '@/lib/theme';
import LayoutWrapper from '../_components/LayoutWrapper';
import RecentPurchasePopup from '../_components/RecentPurchasePopup';
import ScrollAnimations from '../_components/ScrollAnimations';
import CategorySidebar from '../_components/CategorySidebar';
import WhatsAppFloatingButton from '../_components/WhatsAppFloatingButton'; import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaLinkedinIn, FaPinterest, FaWhatsapp } from 'react-icons/fa';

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
                    <footer className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 md:px-8 py-3 bg-[#171310] text-white/80 text-xs border-t border-[#b98a3e]/40"><span>© 2026 GI Furniture — Luxury Living</span><nav aria-label="Social media" className="flex flex-wrap items-center justify-end gap-2 sm:gap-3"><a href="https://www.facebook.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on Facebook" title="GI Furniture (@gifurniturepk) on Facebook" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaFacebookF size={16} /></a><a href="https://www.instagram.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on Instagram" title="GI Furniture (@gifurniturepk) on Instagram" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaInstagram size={18} /></a><a href="https://www.tiktok.com/@gifurniturepk" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on TikTok" title="GI Furniture (@gifurniturepk) on TikTok" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaTiktok size={16} /></a><a href="https://www.youtube.com/@gifurniturepk" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on YouTube" title="GI Furniture (@gifurniturepk) on YouTube" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaYoutube size={16} /></a><a href="https://www.linkedin.com/company/gifurniturepk" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on LinkedIn" title="GI Furniture (@gifurniturepk) on LinkedIn" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaLinkedinIn size={16} /></a><a href="https://www.pinterest.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on Pinterest" title="GI Furniture (@gifurniturepk) on Pinterest" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaPinterest size={18} /></a><a href="https://wa.me/923244307808" target="_blank" rel="noopener noreferrer" aria-label="GI Furniture (@gifurniturepk) on WhatsApp" title="GI Furniture (@gifurniturepk) on WhatsApp" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b98a3e]/40 text-white/85 transition-colors hover:border-[#d4af6a]/80 hover:text-[#d4af6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"><FaWhatsapp size={18} /></a></nav></footer></main>
                </LayoutWrapper>
            </div>
        </SiteSettingsProvider>
    );
}
