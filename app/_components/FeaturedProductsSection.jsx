'use client';
import FeaturedProducts from './FeaturedProducts';
import LazySection from './LazySection';
import { useSiteSettings } from '../store/siteSettingsContext';

const SECTIONS = [
    { collectionSlug: 'new-arrivals', title: 'New Arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: 'chiffon', title: 'Chiffon', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: 'lawn', title: 'Lawn', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: 'hands-bag', title: 'Hands Bag', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: 'stiched', title: 'Stiched', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: '2pc', title: '2PC', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
    { collectionSlug: '3pc', title: '3PC', maxProducts: 8, showMoreButton: true, gridColumns: { mobile: 2, tablet: 3, desktop: 4 } },
];

export default function FeaturedProductsSection({ initialProducts }) {
    const settings = useSiteSettings();
    const dbSections = settings?.homepageProductsSections || [];
    const activeSections = dbSections.length > 0 ? dbSections : SECTIONS;

    return (
        <>
            {activeSections.map((section, index) => {
                const isFirst = index === 0;
                const showLimit = section.maxProducts || 8;
                const showMore = section.showMoreButton ?? true;
                const cols = section.gridColumns || { mobile: 2, tablet: 3, desktop: 4 };

                if (isFirst) {
                    return (
                        <FeaturedProducts
                            key={section.collectionSlug + index}
                            collectionSlug={section.collectionSlug}
                            title={section.title}
                            limit={showLimit}
                            showMore={showMore}
                            columns={cols}
                            initialProducts={section.collectionSlug === 'new-arrivals' ? initialProducts : null}
                        />
                    );
                }

                return (
                    <LazySection key={section.collectionSlug + index} minHeight="350px">
                        <FeaturedProducts
                            collectionSlug={section.collectionSlug}
                            title={section.title}
                            limit={showLimit}
                            showMore={showMore}
                            columns={cols}
                            initialProducts={null}
                        />
                    </LazySection>
                );
            })}
        </>
    );
}