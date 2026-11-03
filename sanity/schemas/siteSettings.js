import { defineField, defineType } from 'sanity';

// Drop this file into your Sanity Studio `schemas/` folder and add `siteSettings`
// to your `schemaTypes` array (usually in sanity.config.ts / schema.js).
//
// Without this type registered in the Studio, the /api/settings/general PUT
// (and the seed route) will be rejected by Sanity with "unknown document type".
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  // Singleton: only ever one document of this type.
  fields: [
    defineField({ name: 'storeName', title: 'Store name', type: 'string' }),
    defineField({ name: 'legalName', title: 'Legal name of company', type: 'string' }),
    defineField({
      name: 'industry',
      title: 'Store industry',
      type: 'string',
      options: {
        list: ['Art & Crafts', 'Home & Garden', 'Fashion', 'Electronics', 'Food & Beverage', 'Health & Beauty'],
      },
    }),
    defineField({ name: 'senderEmail', title: 'Sender email', type: 'string' }),
    defineField({ name: 'accountEmail', title: 'Account email', type: 'string' }),
    defineField({ name: 'phoneNumber', title: 'Phone number', type: 'string' }),
    defineField({ name: 'timezone', title: 'Time zone', type: 'string' }),
    defineField({ name: 'unitSystem', title: 'Unit system', type: 'string' }),
    defineField({ name: 'orderPrefix', title: 'Order ID prefix', type: 'string' }),
    defineField({ name: 'orderSuffix', title: 'Order ID suffix', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'string' }),
    defineField({ name: 'apartment', title: 'Apartment, suite, etc.', type: 'string' }),
    defineField({ name: 'city', title: 'City', type: 'string' }),
    defineField({ name: 'zipCode', title: 'ZIP code', type: 'string' }),
    defineField({ name: 'country', title: 'Country/region', type: 'string' }),
    defineField({
      name: 'logo',
      title: 'Store logo',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      options: { hotspot: true },
      description: 'Site icon shown in the browser tab. Recommended square (e.g. 32×32 or 180×180), under 5MB.',
    }),
    defineField({ name: 'logoAlt', title: 'Logo alt text (plaintext fallback)', type: 'string' }),
    defineField({
      name: 'typography',
      title: 'Typography',
      type: 'object',
      description: 'Storefront heading + body fonts. Managed from the admin General tab.',
      fields: [
        defineField({ name: 'headingFont', title: 'Heading font', type: 'string' }),
        defineField({ name: 'bodyFont', title: 'Body font', type: 'string' }),
      ],
    }),
    defineField({
      name: 'theme',
      title: 'Color palette (theme)',
      type: 'object',
      description: 'Storefront color token → hex map. Managed from the admin General tab.',
    }),
    defineField({
      name: 'bankDepositReceiptMode',
      title: 'Bank Deposit Receipt Mode',
      type: 'string',
      description: 'How customers submit payment proof for Bank Deposit. "upload_only" = receipt upload only, "whatsapp_only" = WhatsApp receipt only, "both_at_least_one" = either upload or WhatsApp (at least one required to place order).',
      options: {
        list: [
          { title: 'Upload on checkout only', value: 'upload_only' },
          { title: 'WhatsApp only', value: 'whatsapp_only' },
          { title: 'Both — at least one required', value: 'both_at_least_one' },
        ],
        layout: 'radio',
      },
      initialValue: 'both_at_least_one',
    }),
    defineField({
      name: 'policies',
      title: 'Store Policies',
      type: 'object',
      description: 'Store policies displayed on the storefront.',
      fields: [
        defineField({ name: 'privacyPolicy', title: 'Privacy Policy', type: 'text' }),
        defineField({ name: 'shippingPolicy', title: 'Shipping Policy', type: 'text' }),
        defineField({ name: 'contactInfoPolicy', title: 'Contact Information', type: 'text' }),
        defineField({ name: 'refundPolicy', title: 'Refund Policy', type: 'text' }),
        defineField({ name: 'termsOfService', title: 'Terms of Service', type: 'text' }),
      ],
    }),
    defineField({
      name: 'adapters',
      title: 'Adapters',
      type: 'object',
      description: 'Configuration for third-party integrations (e.g., WhatsApp).',
      fields: [
        defineField({
          name: 'whatsapp',
          title: 'WhatsApp Adapter',
          type: 'object',
          fields: [
            defineField({ name: 'enabled', title: 'Enabled', type: 'boolean' }),
            defineField({ name: 'phoneNumber', title: 'Phone Number', type: 'string' }),
            defineField({ name: 'position', title: 'Position', type: 'string', options: { list: ['bottom-right', 'bottom-left'] } }),
            defineField({ name: 'presets', title: 'Preset Messages', type: 'array', of: [{ type: 'string' }] }),
          ],
        }),
        defineField({
          name: 'recentPurchase',
          title: 'Recent Purchase Popup',
          type: 'object',
          description: 'Show a social-proof "someone just purchased" popup on the storefront.',
          fields: [
            defineField({ name: 'enabled', title: 'Enabled', type: 'boolean' }),
            defineField({ name: 'position', title: 'Position', type: 'string', options: { list: ['bottom-left', 'bottom-right'] } }),
            defineField({ name: 'minDelaySeconds', title: 'Min Gap Between Popups (seconds)', type: 'number' }),
            defineField({ name: 'maxDelaySeconds', title: 'Max Gap Between Popups (seconds)', type: 'number' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'heroBanners',
      title: 'Hero Banners',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'heroBanner',
          title: 'Hero Banner',
          fields: [
            defineField({
              name: 'image',
              title: 'Banner Image',
              type: 'image',
              options: { hotspot: true },
              fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
            }),
            defineField({
              name: 'href',
              title: 'Target Link (URL or relative path)',
              type: 'string',
            }),
            defineField({
              name: 'tag',
              title: 'Tag text (optional)',
              type: 'string',
            }),
            defineField({
              name: 'title',
              title: 'Heading text (optional)',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description text (optional)',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'homepageBestCategories',
      title: 'Homepage Best Categories',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'bestCategory',
          title: 'Best Category Card',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
            }),
            defineField({ name: 'href', title: 'Redirect Link', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'homepagePopularCategories',
      title: 'Homepage Popular Categories',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'popularCategory',
          title: 'Popular Category Card',
          fields: [
            defineField({ name: 'name', title: 'Category Name', type: 'string' }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
            }),
            defineField({ name: 'link', title: 'Redirect Link', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'homepageProductsSections',
      title: 'Homepage Product Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'homepageProductsSection',
          title: 'Products Section',
          fields: [
            defineField({ name: 'title', title: 'Section Title', type: 'string' }),
            defineField({
              name: 'collectionSlug',
              title: 'Collection Slug',
              type: 'string',
              description: 'Slug of the collection (e.g. new-arrivals, lawn, bags, etc.)',
            }),
            defineField({ name: 'maxProducts', title: 'Max Products Limit', type: 'number', initialValue: 8 }),
            defineField({ name: 'showMoreButton', title: 'Show More Button', type: 'boolean', initialValue: true }),
            defineField({
              name: 'gridColumns',
              title: 'Grid Column count',
              type: 'object',
              fields: [
                defineField({ name: 'desktop', title: 'Desktop Columns', type: 'number', initialValue: 4 }),
                defineField({ name: 'tablet', title: 'Tablet Columns', type: 'number', initialValue: 3 }),
                defineField({ name: 'mobile', title: 'Mobile Columns', type: 'number', initialValue: 2 }),
              ],
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'aboutPageSettings',
      title: 'About Page Settings',
      type: 'object',
      fields: [
        defineField({ name: 'showHero', title: 'Show Hero Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'heroTitle', title: 'Hero Title', type: 'string' }),
        defineField({ name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string' }),
        defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } }),
        
        defineField({ name: 'showHeritage', title: 'Show Heritage Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'heritageTitle', title: 'Heritage Title', type: 'string' }),
        defineField({ name: 'heritageText', title: 'Heritage Text', type: 'text' }),
        defineField({ name: 'heritageImage1', title: 'Heritage Image 1', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'heritageImage2', title: 'Heritage Image 2', type: 'image', options: { hotspot: true } }),

        defineField({ name: 'showJourney', title: 'Show Journey Section', type: 'boolean', initialValue: true }),
        defineField({
          name: 'milestones',
          title: 'Milestones (Journey)',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'milestone',
              title: 'Milestone',
              fields: [
                defineField({ name: 'year', title: 'Year', type: 'string' }),
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text' }),
              ]
            }
          ]
        }),

        defineField({ name: 'showArtisans', title: 'Show Artisans Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'artisansTitle', title: 'Artisans Section Title', type: 'string' }),
        defineField({ name: 'artisansSubtitle', title: 'Artisans Section Subtitle', type: 'text' }),
        defineField({
          name: 'artisans',
          title: 'Artisans / Team',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'artisan',
              title: 'Artisan',
              fields: [
                defineField({ name: 'name', title: 'Name', type: 'string' }),
                defineField({ name: 'role', title: 'Role', type: 'string' }),
                defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
              ]
            }
          ]
        }),

        defineField({ name: 'showAtelier', title: 'Show Atelier Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'atelierTitle', title: 'Atelier Title', type: 'string' }),
        defineField({ name: 'atelierCity', title: 'Atelier City/Location', type: 'string' }),
        defineField({ name: 'atelierAddress', title: 'Atelier Address', type: 'text' }),
        defineField({ name: 'atelierDescription', title: 'Atelier Description', type: 'text' }),
      ]
    }),
    defineField({
      name: 'contactPageSettings',
      title: 'Contact Page Settings',
      type: 'object',
      fields: [
        defineField({ name: 'showHero', title: 'Show Hero Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'heroTitle', title: 'Hero Title', type: 'string' }),
        defineField({ name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string' }),
        defineField({ name: 'heroDescription', title: 'Hero Description', type: 'text' }),
        defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } }),

        defineField({ name: 'showForm', title: 'Show Contact Form', type: 'boolean', initialValue: true }),
        defineField({ name: 'formTitle', title: 'Form Title', type: 'string' }),

        defineField({ name: 'showServices', title: 'Show Services Details', type: 'boolean', initialValue: true }),
        defineField({ name: 'servicesTitle', title: 'Services Section Title', type: 'string' }),
        defineField({ name: 'phone', title: 'Phone Number', type: 'string' }),
        defineField({ name: 'email', title: 'Email Address', type: 'string' }),
        defineField({ name: 'whatsapp', title: 'WhatsApp status text', type: 'string' }),

        defineField({ name: 'showOutlets', title: 'Show Outlets Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'outletsTitle', title: 'Outlets Title', type: 'string' }),
        defineField({
          name: 'boutiques',
          title: 'Boutiques / Outlets list',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'boutique',
              title: 'Boutique Outlet',
              fields: [
                defineField({ name: 'city', title: 'Boutique Name/City', type: 'string' }),
                defineField({ name: 'address', title: 'Address', type: 'text' }),
                defineField({ name: 'phone', title: 'Phone', type: 'string' }),
                defineField({ name: 'hours', title: 'Hours', type: 'string' }),
                defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
              ]
            }
          ]
        }),

        defineField({ name: 'showConsultations', title: 'Show Consultations Section', type: 'boolean', initialValue: true }),
        defineField({ name: 'consultationsTitle', title: 'Consultations Title', type: 'string' }),
        defineField({ name: 'consultationsDescription', title: 'Consultations Description', type: 'text' }),
      ]
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings' }),
  },
});
