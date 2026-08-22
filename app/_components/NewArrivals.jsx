// components/NewArrivals.jsx
'use client';
import Image from 'next/image';
import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSiteSettings } from '../store/siteSettingsContext';

export default function NewArrivals() {
    const carouselRef = useRef(null);
    const settings = useSiteSettings();

    const dbBests = settings?.homepageBestCategories?.map((item, index) => ({
        id: item._key || index,
        title: item.title || '',
        image: item.imageUrl || '/2pc.JPG',
        href: item.href || '#'
    })) || [];

    const activeProducts = dbBests.length > 0 ? dbBests : [
        {
            id: 1,
            title: '2pc Collection',
            href: '/collection/2pc-collection',
            image: '/2pc.JPG',
        },
        {
            id: 2,
            title: '3pc Collection',
            href: '/collection/3pc-collection',
            image: '/3pc.JPG',
        },
        {
            id: 3,
            title: 'Unstitched Collection',
            href: '/collection/unstitched',
            image: '/unstiched.JPG',
        },
        {
            id: 4,
            title: 'Stitched Collection',
            href: '/collection/stitched',
            image: '/stiched.JPG',
        },
    ];

    const scrollCarousel = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = carouselRef.current.offsetWidth * 0.8;
            carouselRef.current.scrollBy({
                left: direction === 'next' ? scrollAmount : -scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="overflow-x-hidden max-w-container-max mx-auto px-0 pt-5 py-3">
            <h1 className="font-[600] !text-black text-[1.12rem] md:text-[1.4rem] mb-4 leading-tight">
                Best Collections
            </h1>
            <div className="flex flex-col lg:flex-row items-center">
                {/* Right Side: Product Carousel */}
                <div className="w-full relative group">
                    <div
                        ref={carouselRef}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-5 overflow-x-auto no-scrollbar carousel-container scroll-smooth"
                    >
                        {activeProducts.map((product, index) => (
                            <Link
                                key={product.id}
                                href={product.href}
                                className="carousel-item overflow-hidden flex-none group/card rounded-xl cursor-pointer"
                            >
                                <div className="relative overflow-hidden aspect-[0.73] bg-surface-container">
                                    <Image
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                                        src={product.image}
                                        alt={product.title}
                                        width={400}
                                        height={548}
                                        priority={index < 2}
                                        loading={index < 2 ? 'eager' : 'lazy'}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-80" />
                                    <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6">
                                        <span className="text-sm text-white">{product.title}</span>
                                        <div className="h-0.5 w-0 bg-secondary transition-all duration-500 group-hover/card:w-full mt-1" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Navigation Controls */}
                    {/* <div className="absolute top-1/2 -translate-y-1/2 -left-0 -right-0 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                            className="pointer-events-auto w-12 h-12 flex items-center justify-center bg-white/90 shadow-lg text-primary hover:bg-secondary hover:text-white transition-all active:scale-95"
                            onClick={() => scrollCarousel('prev')}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            className="pointer-events-auto w-12 h-12 flex items-center justify-center bg-white/90 shadow-lg text-primary hover:bg-secondary hover:text-white transition-all active:scale-95"
                            onClick={() => scrollCarousel('next')}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div> */}


                </div>
            </div>
        </section>
    );
}