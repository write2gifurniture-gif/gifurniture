'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=700&fit=crop';

const colMapMobile = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' };
const colMapTablet = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6' };
const colMapDesktop = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' };

export default function FeaturedProducts({ 
    collectionSlug, 
    title, 
    initialProducts = null,
    limit = 8,
    showMore = true,
    columns = { mobile: 2, tablet: 3, desktop: 4 }
}) {
    const mapProduct = useCallback((p) => ({
        ...p,
        displayImage: p.image || PLACEHOLDER_IMAGE,
        priceFormatted: `PKR ${Number(p.price).toLocaleString()}`,
    }), []);

    const [products, setProducts] = useState(() => initialProducts ? initialProducts.map(mapProduct).slice(0, limit) : []);
    const [loading, setLoading] = useState(!initialProducts);
    const fetched = useRef(false);

    useEffect(() => {
        if (!collectionSlug) return;
        if (initialProducts) return;
        if (fetched.current) return;
        fetched.current = true;

        const fetchProducts = async () => {
            try {
                const res = await fetch(`/api/showcase?collectionSlug=${encodeURIComponent(collectionSlug)}&limit=${limit}&offset=0`);
                const data = await res.json();
                if (data.success) {
                    const mapped = data.products.map(mapProduct);
                    setProducts(mapped);
                }
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [collectionSlug, initialProducts, mapProduct, limit]);

    const colClass = `${colMapMobile[columns?.mobile || 2] || 'grid-cols-2'} ${colMapTablet[columns?.tablet || 3] || 'md:grid-cols-3'} ${colMapDesktop[columns?.desktop || 4] || 'lg:grid-cols-4'}`;

    if (loading) {
        return (
            <section className="py-0 max-w-container-max mx-auto">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <h2 className="font-[600] !text-black text-[1.12rem] md:text-[1.4rem] mb-4 leading-tight">{title || collectionSlug}</h2>
                        <p className="text-label-md font-label-md text-on-surface-variant tracking-widest uppercase mt-2">
                            Explore Our Collection
                        </p>
                    </div>
                </div>
                <div className={`grid ${colClass} gap-2 gap-y-4`}>
                    {[...Array(columns?.desktop || 4)].map((_, i) => (
                        <div key={i} className="bg-surface-container-low animate-pulse h-80 rounded" />
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="py-6 px-0 max-w-container-max mx-auto border-b border-[#E1E3E5]/50 last:border-b-0">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="font-[600] !text-black text-[1.12rem] md:text-[1.4rem] mb-0 leading-tight">{title || collectionSlug}</h2>
                    <p className="text-label-md font-label-md text-on-surface-variant tracking-widest uppercase mt-2">
                        Featured Styles
                    </p>
                </div>
            </div>

            <div className={`grid ${colClass} gap-2 md:gap-5 gap-y-2`}>
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard
                            key={product._id}
                            id={product._id}
                            title={product.title}
                            price={product.priceFormatted || `PKR ${Number(product.price).toLocaleString()}`}
                            priceNumeric={typeof product.price === 'number' ? product.price : Number(product.price)}
                            compareAtPrice={product.compareAtPrice}
                            image={product.displayImage}
                            slug={product.slug}
                            type={product.type || product.productType}
                            sizes={product.sizes}
                            colors={product.colors}
                            reviewAvg={product.reviewAvg || 0}
                            reviewCount={product.reviewCount || 0}
                        />
                    ))
                ) : (
                    <p className="col-span-full text-center py-10 text-on-surface-variant/75 text-sm bg-surface-container-low/50 rounded-xl border border-dashed border-[#E1E3E5]">
                        No products found in {title || collectionSlug}
                    </p>
                )}
            </div>

            {showMore && products.length > 0 && (
                <div className="mt-8 flex justify-center">
                    <Link
                        href={`/collection/${collectionSlug}`}
                        className="border border-primary text-primary px-6 py-2.5 font-label-md uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all duration-300 text-xs"
                    >
                        Show More
                    </Link>
                </div>
            )}
        </section>
    );
}