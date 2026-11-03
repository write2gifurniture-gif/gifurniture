import { NextResponse } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';
import client from '@/lib/sanityClient';
import { withTimestamps } from '@/lib/sanityHelpers';
import { verifyAdminToken } from '@/lib/auth';

// Fields we allow admins to edit (whitelist — everything else is ignored)
const EDITABLE_FIELDS = [
  'storeName',
  'legalName',
  'industry',
  'senderEmail',
  'accountEmail',
  'phoneNumber',
  'timezone',
  'unitSystem',
  'orderPrefix',
  'orderSuffix',
  'address',
  'apartment',
  'city',
  'zipCode',
  'country',
  'logo',
  'favicon',
  'logoAlt',
  'typography',
  'theme',
  'shipping',
  'policies',
  'adapters',
  'heroBanners',
  'homepageBestCategories',
  'homepagePopularCategories',
  'homepageProductsSections',
  'aboutPageSettings',
  'contactPageSettings',
];

// GROQ projection that returns a stable, cacheable shape for the storefront.
// `logoUrl` is dereferenced so the public client never needs a second query.
const SETTINGS_PROJECTION = `{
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
  },
  "createdAt": _createdAt,
  "updatedAt": _updatedAt
}`;

const DEFAULT_SETTINGS = {
  storeName: 'GIFurniture',
  legalName: 'GIFurniture Fashion House',
  industry: 'Fashion',
  senderEmail: 'hello@gifurniture.com',
  accountEmail: 'info@gifurniture.com',
  phoneNumber: '',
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
  typography: { headingFont: 'EB Garamond', bodyFont: 'Manrope' },
  theme: null,
  shipping: {
    cod: true,
    bankDeposit: false,
    bankDetails: { accountTitle: '', accountNumber: '', bankName: '', iban: '' },
    standardCharge: 250,
    freeShippingThreshold: 10000,
    shippingMethods: [
      { id: 'standard', name: 'Standard Shipping', description: '3–5 Business Days', charge: 250, isDefault: true },
    ],
  },
  policies: {
    privacyPolicy: '',
    shippingPolicy: '',
    contactInfoPolicy: '',
    refundPolicy: '',
    termsOfService: '',
  },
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

// GET /api/settings/general — public read used by the storefront (cached via CDN + ISR)
export async function GET() {
  try {
    const settings = await client.fetch(`*[_type == "siteSettings"][0] ${SETTINGS_PROJECTION}`);

    if (!settings) {
      return NextResponse.json({ success: true, settings: DEFAULT_SETTINGS });
    }

    return NextResponse.json({ success: true, settings });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT /api/settings/general — admin-only update
export async function PUT(request) {
  try {
    const authResult = verifyAdminToken(request);
    if (!authResult.success) {
      return NextResponse.json({ success: false, error: authResult.error }, { status: authResult.status });
    }

    const body = await request.json();

    // Whitelist + sanitize incoming fields
    const patchData = {};
    for (const field of EDITABLE_FIELDS) {
      if (field in body) patchData[field] = body[field];
    }

    const existing = await client.fetch(`*[_type == "siteSettings"][0]{ _id }`);
    let settings;

    if (existing) {
      settings = await client.patch(existing._id).set(patchData).commit({ autoGenerateArrayKeys: true });
    } else {
      settings = await client.create({ _type: 'siteSettings', ...patchData });
    }

    // Purge caches so the new logo/name show up on the storefront immediately.
    revalidateTag('site-settings', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/about');
    revalidatePath('/contact');

    // Return the same projected shape as GET
    const refetched = await client.fetch(
      `*[_type == "siteSettings" && _id == $id][0] ${SETTINGS_PROJECTION}`,
      { id: settings._id }
    );

    return NextResponse.json({ success: true, settings: refetched });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
