import { unstable_cache } from 'next/cache';
import { publicClient } from './sanityClientPublic';

const DEFAULT_SETTINGS = {
  storeName: 'GIFurniture',
  legalName: 'GIFurniture Fashion House',
  industry: 'Fashion',
  senderEmail: 'hello@gifurniture.com',
  accountEmail: 'info@gifurniture.com',
  timezone: '(GMT+05:00) Pakistan Standard Time',
  unitSystem: 'Metric system (kg, cm, etc.)',
  orderPrefix: '#ZAR-',
  orderSuffix: '',
  address: '',
  apartment: '',
  city: '',
  zipCode: '',
  country: 'Pakistan',
  logo: null,
  logoUrl: null,
  favicon: null,
  faviconUrl: null,
  logoAlt: '',
  typography: null,
  theme: null,
  adapters: {
    whatsapp: {
      enabled: false,
      phoneNumber: '',
      position: 'bottom-right',
      presets: [],
    },
    recentPurchase: {
      enabled: true,
      position: 'bottom-left',
      minDelaySeconds: 6,
      maxDelaySeconds: 14,
    },
  },
};

// Cached fetcher for storefront settings. Wrapped in unstable_cache so reads are
// served from the Next.js data cache (tagged 'site-settings') and we also lean on
// the Sanity CDN (publicClient.useCdn = true). The admin PUT handler calls
// revalidateTag('site-settings', { expire: 0 }) to purge this on every save.
export const getSiteSettings = unstable_cache(
  async () => {
    try {
      const settings = await publicClient.fetch(
        `*[_type == "siteSettings"][0]{
          ...,
          "logoUrl": select(logo.asset._ref != null => logo.asset->url),
          "faviconUrl": select(favicon.asset._ref != null => favicon.asset->url),
          "logoAlt": coalesce(logo.alt, ""),
          heroBanners[]{
            ...,
            "imageUrl": image.asset->url
          },
          homepageBestCategories[]{
            ...,
            "imageUrl": image.asset->url
          },
          homepagePopularCategories[]{
            ...,
            "imageUrl": image.asset->url
          },
          homepageProductsSections[]{
            ...
          },
          aboutPageSettings{
            ...,
            "heroImageUrl": heroImage.asset->url,
            "heritageImage1Url": heritageImage1.asset->url,
            "heritageImage2Url": heritageImage2.asset->url,
            milestones[]{
              ...
            },
            artisans[]{
              ...,
              "imageUrl": image.asset->url
            }
          },
          contactPageSettings{
            ...,
            "heroImageUrl": heroImage.asset->url,
            boutiques[]{
              ...,
              "imageUrl": image.asset->url
            }
          }
        }`
      );
      return settings || DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error fetching site settings:', error);
      return DEFAULT_SETTINGS;
    }
  },
  ['site-settings'],
  { revalidate: 300, tags: ['site-settings'] }
);
