'use client';
// components/Footer.jsx
import Link from 'next/link';
import { useState } from 'react';
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaPinterest } from 'react-icons/fa';
import Image from 'next/image';
import { useSiteSettings } from '../store/siteSettingsContext';
import { X, Send } from 'lucide-react';

export default function Footer() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const settings = useSiteSettings();
    const logoSrc = settings?.logoUrl || 'https://cdn.sanity.io/images/6p7s5w2v/production/efebcfc04bfc4eb4f4fbcff7b7f26e7c-417x308.png';
    const storeName = settings?.storeName || 'GIFurniture';

    const handleWhatsAppSubmit = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        const encodedMessage = encodeURIComponent(message.trim());
        window.open(`https://wa.me/+923124190029?text=${encodedMessage}`, '_blank');
        setMessage('');
        setIsOpen(false);
    };

    return (
        <>
            <footer className="mt-8 bg-white border-t border-secondary/30 pt-stack-lg pb-10">
                <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row flex-wrap gap-gutter mb-20">
                    {/* First Column - 35% width on desktop */}
                    <div className="w-full md:w-[35%] lg:w-[35%]">
                        <Link
                            href="/"
                            className="text-headline-sm font-headline-sm text-primary mb-6 block uppercase tracking-widest"
                        >
                            <Image src={logoSrc} width="150" height="100" alt={storeName} />
                        </Link>
                        <p className="text-body-lg font-body-md text-on-surface-variant leading-relaxed">
                            Dedicated to the art of luxury furniture, fusing timeless craftsmanship with modern, elegant design for beautiful homes across Pakistan.
                        </p>
                    </div>

                    {/* Remaining columns take up remaining space */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
                        {/* Collections Column */}
                        <div>
                            <h4 className="font-bold text-base text-primary mb-8 tracking-widest">
                                COLLECTIONS
                            </h4>
                            <ul className="space-y-4">
                                {[
                                    { name: 'Sofas', slug: 'sofa' },
                                    { name: 'Bed Sets', slug: 'bed' },
                                    { name: 'Dining', slug: 'dining' },
                                    { name: 'Wardrobes', slug: 'wardrobe' },
                                    { name: 'Chairs', slug: 'chair' },
                                    { name: 'Tables', slug: 'table' },
                                    { name: 'Luxury Collection', slug: 'luxury' },
                                ].map((cat) => (
                                    <li key={cat.slug}>
                                        <Link
                                            href={`/search?q=${cat.slug}`}
                                            className="text-on-surface-variant font-label-sm hover:text-secondary transition-all"
                                        >
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Assistance Column */}
                        <div>
                            <h4 className="font-bold text-base text-primary mb-8 tracking-widest">
                                Quick Links
                            </h4>
                            <ul className="space-y-4">
                                <li>
                                    <Link
                                        href="/contact"
                                        className="text-on-surface-variant font-label-sm hover:text-secondary transition-all"
                                    >
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/about"
                                        className="text-on-surface-variant font-label-sm hover:text-secondary transition-all"
                                    >
                                        About
                                    </Link>
                                </li>
                               
                            </ul>
                        </div>

                        {/* Connect Column */}
                        <div>
                            <h4 className="font-bold text-base  text-primary mb-8 tracking-widest">
                                CONNECT
                            </h4>
                            <div className="flex space-x-6">
                                {/* <Link
                                    href="#"
                                    className="text-secondary hover:text-primary transition-all duration-300 active:scale-95"
                                    aria-label="Facebook"
                                >
                                    <FaFacebook size={24} />
                                </Link> */}
                                <Link
                                    href="https://www.instagram.com/gifurniturepk/"
                                    className="text-secondary hover:text-primary transition-all duration-300 active:scale-95"
                                    aria-label="GI Furniture (@gifurniturepk) on Instagram" title="GI Furniture (@gifurniturepk) on Instagram"
                                >
                                    <FaInstagram size={24} />
                                </Link>
                                <Link href="https://www.pinterest.com/gifurniturepk/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-all duration-300 active:scale-95" aria-label="GI Furniture (@gifurniturepk) on Pinterest" title="GI Furniture (@gifurniturepk) on Pinterest"><FaPinterest size={24} /></Link><Link href="https://wa.me/923244307808" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-all duration-300 active:scale-95" aria-label="GI Furniture (@gifurniturepk) on WhatsApp" title="GI Furniture (@gifurniturepk) on WhatsApp"><FaWhatsapp size={24} /></Link>
                            </div>
                            <div className="mt-8">
                                <p className="text-label-sm font-label-sm text-on-surface-variant">
                                    Pakistan | Global Shipping
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center md:text-left">
                    <p className="text-label-sm font-label-sm text-on-tertiary-container">
                        &copy; 2024 {storeName}. Crafting Heritage with Contemporary Luxury.
                    </p>
                </div>
            </footer>

           
        </>
    );
}
