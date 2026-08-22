// app/customizer/page.jsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Layers,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  Save,
  ImageIcon,
  Loader2,
  Sparkles,
  Link2,
  Tag,
  Type,
  FileText,
  AlertCircle,
  Eye,
  EyeOff,
  Smartphone,
  Monitor,
  Phone,
  Mail,
  MessageCircle,
  Star,
  Check,
  ChevronLeft,
  Settings
} from 'lucide-react';
import Button from '../_components/Admin/Button';

// Default static fallbacks for Home Page
const DEFAULT_BEST_CATEGORIES = [
  { title: '2pc Collection', href: '/collection/2pc-collection', imageUrl: '/2pc.JPG', imageAssetRef: '' },
  { title: '3pc Collection', href: '/collection/3pc-collection', imageUrl: '/3pc.JPG', imageAssetRef: '' },
  { title: 'Unstitched Collection', href: '/collection/unstitched', imageUrl: '/unstiched.JPG', imageAssetRef: '' },
  { title: 'Stitched Collection', href: '/collection/stitched', imageUrl: '/stiched.JPG', imageAssetRef: '' }
];

const DEFAULT_POPULAR_CATEGORIES = [
  { name: 'New Arrivals', link: '/newsarrivals', imageUrl: '/newarrivals-collection.JPG', imageAssetRef: '' },
  { name: 'Lawn', link: '/lawn', imageUrl: '/lawn-collection.JPG', imageAssetRef: '' },
  { name: 'Chiffon', link: '/chiffon', imageUrl: '/chiffon-collection.JPG', imageAssetRef: '' },
  { name: '2PC', link: '/2pc', imageUrl: '/2pc-collection.JPG', imageAssetRef: '' },
  { name: '3PC', link: '/3pc', imageUrl: '/3pc-collection.JPG', imageAssetRef: '' },
  { name: 'Bags', link: '/hands-bag', imageUrl: 'https://cdn.sanity.io/images/kb41e1az/production/b63a5bf3764dacd65840844a65bd309148a5fc1d-1204x1600.jpg', imageAssetRef: '' },
  { name: 'Stiched', link: '/stitched', imageUrl: '/stiched-collection.JPG', imageAssetRef: '' }
];

const DEFAULT_PRODUCT_SECTIONS = [
  { title: 'New Arrivals', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: 'Chiffon', collectionSlug: 'chiffon', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } }
];

// Default static fallbacks for About Us Page
const DEFAULT_MILESTONES = [
  { year: '1994', title: 'Establishment of the Atelier', description: 'Established as a premier bridal atelier in Lahore, specializing in the bespoke creation of hand-embroidered trousseaus.' },
  { year: '2008', title: 'Inception of Prêt-à-Porter', description: 'Introduced ready-to-wear collection, marrying traditional craftsmanship with contemporary sensibilities.' },
  { year: '2024', title: 'International Expansion', description: 'Recognized as a global luxury brand, serving patrons in more than twenty countries.' }
];

const DEFAULT_ARTISANS = [
  { name: 'Master Ashraf', role: 'Head of Tailoring', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmxahtebSjWKWjAcjSEW4mbLzGPUpl7OqZkAsUuKso5s-1QspQWiHYuVnpVrMMg4W1tKXKonConALrzpdzpNj9t8T3xhcR0-nvpb9Gh-aomyqtIVHZa1xZKUiRqoMrtfeLbUW3d3SY7UpZKvZkd4v0skuf2D62b2WiW28xuQ7VNS2AUwWfNSrwAiQWTx74D6MgkxeOWQ195NJrrukwXAPe7ymGQ8IVo1iBfRl3bmIme_ciTxFTzXyzjjakvuPIQBYWSAw6mSDXHyjH' },
  { name: 'Sarah Khan', role: 'Creative Design Lead', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBea3GXCb2E0S_7Xu4UO8IsHuFLMGyGef4rcjULfCyQ9jMiavd3mNrJh9WYawlFwksnwqHyVHkxLtLf0MxgsCoNr7tQ0fQl2ymCb__q-B1euj5_XxeEvZutjJrupq55kYWmt8UlbOhoTvlC8Gs7UfTQk6RSgoeKojoZnOZXt26aEQ71XN73tZRU-mMYotv60OcS44AoFfT0N48RHF2Q_PatsiwsWB8uYABB-1Xf7mijYZyoZlH6XCYS0x2Sz5kM_vcZ0S1-K2qJD54X' },
  { name: 'Bee Gul', role: 'Master of Hand‑Embroidery', image: 'https://lh3.googleusercontent.com/aida/AP1WRLvtnZr6nIx1_yM4HAGsIDVg-kdLkZfO8rxfH9i4FI_zjqvOJUhRCGxmbb_oE2zW3lSccmRk56CEw6RVj4SE6zFvAiCfL3ZlLQDieHCOCgyKyu14rGmxkhmBHVnc5r2cpgD42Ajg21pnZgJV99Tc54XlnTpUlR8wOyfrEb_6sUillmLld63WSHK-sYqxNmUO6ukr1IOFOjEULxVwrzZzV7UgkWTe1uVRPxzhAumQU8I0UgA9oN6drkSUYwJy' }
];

// Default static fallbacks for Contact Page
const DEFAULT_BOUTIQUES = [
  { city: 'Lahore Flagship', address: 'House No. 596-E, Askari X, Block E Askari X, Lahore, 54000, Pakistan', phone: '+92 344 3413824', hours: '11:00 AM – 09:30 PM (PKT)', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzm1_aRMBNQQjYzFrjUbquhJGaruDS0N0Zezr459hn8y0q3aG8jmqjv0AbisSz603t_0MkPsCJwIDZ_MV6ye2NpBSFsKtNIoATmSpzyYkqZkfotuRQfftbCfh6FsIRcXZCgUXVgWBP95sjyi85XPwnkKNEnSXxc9FvHNXGTvWjgPA5xC-D3zPLOCZLjGZIzyxgkM_fAtUt5-ix7rA37s6wruMX1uO5Le_FeGzpSkqw1pj4laM2RWhZIsSKfY8BdaqKz_OHgOGbiuQs' }
];

const PageCustomizer = () => {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'about' | 'contact'
  const [selectedSection, setSelectedSection] = useState(null); // section ID
  const [previewDevice, setPreviewDevice] = useState('desktop');

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [uploadingIndex, setUploadingIndex] = useState(null);

  // Dynamic states
  const [homeBanners, setHomeBanners] = useState([]);
  const [homeBest, setHomeBest] = useState([]);
  const [homePopular, setHomePopular] = useState([]);
  const [homeSections, setHomeSections] = useState([]);

  const [aboutSettings, setAboutSettings] = useState({
    showHero: true, heroTitle: '', heroSubtitle: '', heroImageUrl: '', heroAssetRef: '',
    showHeritage: true, heritageTitle: '', heritageText: '', heritageImage1Url: '', heritageImage1Ref: '', heritageImage2Url: '', heritageImage2Ref: '',
    showJourney: true, milestones: [],
    showArtisans: true, artisansTitle: '', artisansSubtitle: '', artisans: [],
    showAtelier: true, atelierTitle: '', atelierCity: '', atelierAddress: '', atelierDescription: ''
  });

  const [contactSettings, setContactSettings] = useState({
    showHero: true, heroTitle: '', heroSubtitle: '', heroDescription: '', heroImageUrl: '', heroAssetRef: '',
    showForm: true, formTitle: '',
    showServices: true, servicesTitle: '', phone: '', email: '', whatsapp: '',
    showOutlets: true, outletsTitle: '', boutiques: [],
    showConsultations: true, consultationsTitle: '', consultationsDescription: ''
  });

  // Adding new list item helpers
  const [newBanner, setNewBanner] = useState({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
  const [newBestCard, setNewBestCard] = useState({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals' });
  const [newPopularCard, setNewPopularCard] = useState({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals' });
  
  // Load Settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/settings/general', { credentials: 'include' });
        const result = await res.json();
        if (result.success && result.settings) {
          const s = result.settings;

          setHomeBanners((s.heroBanners || []).map(b => ({
            _key: b._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: b.image?.asset?._ref || '',
            imageUrl: b.imageUrl || '',
            href: b.href || '',
            tag: b.tag || '',
            title: b.title || '',
            description: b.description || '',
            alt: b.image?.alt || ''
          })));

          setHomeBest((s.homepageBestCategories || []).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            title: item.title || '',
            href: item.href || '',
            alt: item.image?.alt || ''
          })));

          setHomePopular((s.homepagePopularCategories || []).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            name: item.name || '',
            link: item.link || '',
            alt: item.image?.alt || ''
          })));

          setHomeSections((s.homepageProductsSections || []).map(sec => ({
            _key: sec._key || Math.random().toString(36).substring(2, 9),
            title: sec.title || '',
            collectionSlug: sec.collectionSlug || '',
            maxProducts: sec.maxProducts || 8,
            showMoreButton: sec.showMoreButton ?? true,
            gridColumns: {
              desktop: sec.gridColumns?.desktop || 4,
              tablet: sec.gridColumns?.tablet || 3,
              mobile: sec.gridColumns?.mobile || 2
            }
          })));

          const ab = s.aboutPageSettings || {};
          setAboutSettings({
            showHero: ab.showHero ?? true,
            heroTitle: ab.heroTitle || '',
            heroSubtitle: ab.heroSubtitle || '',
            heroImageUrl: ab.heroImageUrl || '',
            heroAssetRef: ab.heroImage?.asset?._ref || '',

            showHeritage: ab.showHeritage ?? true,
            heritageTitle: ab.heritageTitle || '',
            heritageText: ab.heritageText || '',
            heritageImage1Url: ab.heritageImage1Url || '',
            heritageImage1Ref: ab.heritageImage1?.asset?._ref || '',
            heritageImage2Url: ab.heritageImage2Url || '',
            heritageImage2Ref: ab.heritageImage2?.asset?._ref || '',

            showJourney: ab.showJourney ?? true,
            milestones: ab.milestones || [],

            showArtisans: ab.showArtisans ?? true,
            artisansTitle: ab.artisansTitle || '',
            artisansSubtitle: ab.artisansSubtitle || '',
            artisans: (ab.artisans || []).map(a => ({
              _key: a._key || Math.random().toString(36).substring(2, 9),
              imageAssetRef: a.image?.asset?._ref || '',
              imageUrl: a.imageUrl || '',
              name: a.name || '',
              role: a.role || ''
            })),

            showAtelier: ab.showAtelier ?? true,
            atelierTitle: ab.atelierTitle || '',
            atelierCity: ab.atelierCity || '',
            atelierAddress: ab.atelierAddress || '',
            atelierDescription: ab.atelierDescription || ''
          });

          const co = s.contactPageSettings || {};
          setContactSettings({
            showHero: co.showHero ?? true,
            heroTitle: co.heroTitle || '',
            heroSubtitle: co.heroSubtitle || '',
            heroDescription: co.heroDescription || '',
            heroImageUrl: co.heroImageUrl || '',
            heroAssetRef: co.heroImage?.asset?._ref || '',

            showForm: co.showForm ?? true,
            formTitle: co.formTitle || '',

            showServices: co.showServices ?? true,
            servicesTitle: co.servicesTitle || '',
            phone: co.phone || '',
            email: co.email || '',
            whatsapp: co.whatsapp || '',

            showOutlets: co.showOutlets ?? true,
            outletsTitle: co.outletsTitle || '',
            boutiques: (co.boutiques || []).map(b => ({
              _key: b._key || Math.random().toString(36).substring(2, 9),
              imageAssetRef: b.image?.asset?._ref || '',
              imageUrl: b.imageUrl || '',
              city: b.city || '',
              address: b.address || '',
              phone: b.phone || '',
              hours: b.hours || ''
            })),

            showConsultations: co.showConsultations ?? true,
            consultationsTitle: co.consultationsTitle || '',
            consultationsDescription: co.consultationsDescription || ''
          });
        }
      } catch (error) {
        console.error('Error loading settings:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleUploadImage = async (e, type, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploadingIndex(`${type}-${index}`);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd, credentials: 'include' });
      const data = await res.json();
      
      if (data.success) {
        if (type === 'new-banner') setNewBanner(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-best') setNewBestCard(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-popular') setNewPopularCard(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        
        if (type === 'banner') setHomeBanners(p => { const c = [...p]; c[index] = { ...c[index], imageAssetRef: data.public_id, imageUrl: data.url }; return c; });
        if (type === 'best') setHomeBest(p => { const c = [...p]; c[index] = { ...c[index], imageAssetRef: data.public_id, imageUrl: data.url }; return c; });
        if (type === 'popular') setHomePopular(p => { const c = [...p]; c[index] = { ...c[index], imageAssetRef: data.public_id, imageUrl: data.url }; return c; });
        
        if (type === 'about-hero') setAboutSettings(p => ({ ...p, heroAssetRef: data.public_id, heroImageUrl: data.url }));
        if (type === 'about-heritage1') setAboutSettings(p => ({ ...p, heritageImage1Ref: data.public_id, heritageImage1Url: data.url }));
        if (type === 'about-heritage2') setAboutSettings(p => ({ ...p, heritageImage2Ref: data.public_id, heritageImage2Url: data.url }));
        if (type === 'about-artisan') setAboutSettings(p => {
          const c = [...p.artisans];
          c[index] = { ...c[index], imageAssetRef: data.public_id, imageUrl: data.url };
          return { ...p, artisans: c };
        });

        if (type === 'contact-hero') setContactSettings(p => ({ ...p, heroAssetRef: data.public_id, heroImageUrl: data.url }));
        if (type === 'contact-boutique') setContactSettings(p => {
          const c = [...p.boutiques];
          c[index] = { ...c[index], imageAssetRef: data.public_id, imageUrl: data.url };
          return { ...p, boutiques: c };
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('saving');

    const updateBody = {
      heroBanners: homeBanners.map(b => ({
        _type: 'heroBanner',
        _key: b._key,
        image: b.imageAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: b.imageAssetRef }, alt: b.alt || '' } : undefined,
        href: b.href, tag: b.tag || '', title: b.title || '', description: b.description || ''
      })).filter(b => b.image || b.href),

      homepageBestCategories: homeBest.map(b => ({
        _type: 'bestCategory',
        _key: b._key,
        title: b.title || '',
        image: b.imageAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: b.imageAssetRef } } : undefined,
        href: b.href
      })),

      homepagePopularCategories: homePopular.map(b => ({
        _type: 'popularCategory',
        _key: b._key,
        name: b.name || '',
        image: b.imageAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: b.imageAssetRef } } : undefined,
        link: b.link
      })),

      homepageProductsSections: homeSections.map(s => ({
        _type: 'homepageProductsSection',
        _key: s._key,
        title: s.title || '',
        collectionSlug: s.collectionSlug || '',
        maxProducts: Number(s.maxProducts),
        showMoreButton: s.showMoreButton,
        gridColumns: { _type: 'object', desktop: Number(s.gridColumns?.desktop), tablet: Number(s.gridColumns?.tablet), mobile: Number(s.gridColumns?.mobile) }
      })),

      aboutPageSettings: {
        _type: 'object',
        showHero: aboutSettings.showHero,
        heroTitle: aboutSettings.heroTitle,
        heroSubtitle: aboutSettings.heroSubtitle,
        heroImage: aboutSettings.heroAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: aboutSettings.heroAssetRef } } : undefined,
        
        showHeritage: aboutSettings.showHeritage,
        heritageTitle: aboutSettings.heritageTitle,
        heritageText: aboutSettings.heritageText,
        heritageImage1: aboutSettings.heritageImage1Ref ? { _type: 'image', asset: { _type: 'reference', _ref: aboutSettings.heritageImage1Ref } } : undefined,
        heritageImage2: aboutSettings.heritageImage2Ref ? { _type: 'image', asset: { _type: 'reference', _ref: aboutSettings.heritageImage2Ref } } : undefined,

        showJourney: aboutSettings.showJourney,
        milestones: aboutSettings.milestones.map(m => ({ _type: 'object', year: m.year, title: m.title, description: m.description })),

        showArtisans: aboutSettings.showArtisans,
        artisansTitle: aboutSettings.artisansTitle,
        artisansSubtitle: aboutSettings.artisansSubtitle,
        artisans: aboutSettings.artisans.map(a => ({
          _type: 'object',
          _key: a._key,
          name: a.name,
          role: a.role,
          image: a.imageAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: a.imageAssetRef } } : undefined
        })),

        showAtelier: aboutSettings.showAtelier,
        atelierTitle: aboutSettings.atelierTitle,
        atelierCity: aboutSettings.atelierCity,
        atelierAddress: aboutSettings.atelierAddress,
        atelierDescription: aboutSettings.atelierDescription
      },

      contactPageSettings: {
        _type: 'object',
        showHero: contactSettings.showHero,
        heroTitle: contactSettings.heroTitle,
        heroSubtitle: contactSettings.heroSubtitle,
        heroDescription: contactSettings.heroDescription,
        heroImage: contactSettings.heroAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: contactSettings.heroAssetRef } } : undefined,

        showForm: contactSettings.showForm,
        formTitle: contactSettings.formTitle,

        showServices: contactSettings.showServices,
        servicesTitle: contactSettings.servicesTitle,
        phone: contactSettings.phone,
        email: contactSettings.email,
        whatsapp: contactSettings.whatsapp,

        showOutlets: contactSettings.showOutlets,
        outletsTitle: contactSettings.outletsTitle,
        boutiques: contactSettings.boutiques.map(b => ({
          _type: 'object',
          _key: b._key,
          city: b.city,
          address: b.address,
          phone: b.phone,
          hours: b.hours,
          image: b.imageAssetRef ? { _type: 'image', asset: { _type: 'reference', _ref: b.imageAssetRef } } : undefined
        })),

        showConsultations: contactSettings.showConsultations,
        consultationsTitle: contactSettings.consultationsTitle,
        consultationsDescription: contactSettings.consultationsDescription
      }
    };

    try {
      const res = await fetch('/api/settings/general', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateBody),
        credentials: 'include'
      });
      const result = await res.json();
      if (result.success) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-[#F6FAFE]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-on-surface-variant text-sm font-semibold">Loading Customizer...</p>
      </div>
    );
  }

  // Active section tree nodes config
  const sectionsList = {
    home: [
      { id: 'hero', title: 'Hero Carousel', visible: true },
      { id: 'best', title: 'Best Collections Grid', visible: true },
      { id: 'popular', title: 'Popular Categories', visible: true },
      { id: 'sections', title: 'Showcase Sections', visible: true }
    ],
    about: [
      { id: 'about-hero', title: 'Hero Section', visible: aboutSettings.showHero, setVisible: (v) => setAboutSettings(p => ({ ...p, showHero: v })) },
      { id: 'about-heritage', title: 'Heritage Section', visible: aboutSettings.showHeritage, setVisible: (v) => setAboutSettings(p => ({ ...p, showHeritage: v })) },
      { id: 'about-journey', title: 'Journey Milestones', visible: aboutSettings.showJourney, setVisible: (v) => setAboutSettings(p => ({ ...p, showJourney: v })) },
      { id: 'about-artisans', title: 'Artisans & Designers', visible: aboutSettings.showArtisans, setVisible: (v) => setAboutSettings(p => ({ ...p, showArtisans: v })) },
      { id: 'about-atelier', title: 'Atelier Details', visible: aboutSettings.showAtelier, setVisible: (v) => setAboutSettings(p => ({ ...p, showAtelier: v })) }
    ],
    contact: [
      { id: 'contact-hero', title: 'Hero Banner', visible: contactSettings.showHero, setVisible: (v) => setContactSettings(p => ({ ...p, showHero: v })) },
      { id: 'contact-form', title: 'Inquiry Form', visible: contactSettings.showForm, setVisible: (v) => setContactSettings(p => ({ ...p, showForm: v })) },
      { id: 'contact-services', title: 'Client Services Contacts', visible: contactSettings.showServices, setVisible: (v) => setContactSettings(p => ({ ...p, showServices: v })) },
      { id: 'contact-outlets', title: 'Boutiques & Outlets', visible: contactSettings.showOutlets, setVisible: (v) => setContactSettings(p => ({ ...p, showOutlets: v })) },
      { id: 'contact-consultations', title: 'Private Consultations', visible: contactSettings.showConsultations, setVisible: (v) => setContactSettings(p => ({ ...p, showConsultations: v })) }
    ]
  };

  // Safe Variable Resolving for Previews
  // About Page settings extraction
  const showHeroAbout = aboutSettings.showHero ?? true;
  const heroTitleAbout = aboutSettings.heroTitle || 'The Art of \nTimeless Heritage';
  const heroSubtitleAbout = aboutSettings.heroSubtitle || 'Established 1994';
  const heroImageAbout = aboutSettings.heroImageUrl || '/about.JPG';

  const showHeritageAbout = aboutSettings.showHeritage ?? true;
  const heritageTitleAbout = aboutSettings.heritageTitle || 'Our Heritage';
  const heritageTextAbout = aboutSettings.heritageText || 'Our history is rooted in craftsmanship...';
  const heritageImage1About = aboutSettings.heritageImage1Url || '/about.JPG';
  const heritageImage2About = aboutSettings.heritageImage2Url || '/about.JPG';

  const showJourneyAbout = aboutSettings.showJourney ?? true;
  const milestonesAbout = aboutSettings.milestones?.length > 0 ? aboutSettings.milestones : DEFAULT_MILESTONES;

  const showArtisansAbout = aboutSettings.showArtisans ?? true;
  const artisansTitleAbout = aboutSettings.artisansTitle || 'The Custodians of Craftsmanship';
  const artisansSubtitleAbout = aboutSettings.artisansSubtitle || 'Our commitment to excellence...';
  const artisansAbout = aboutSettings.artisans?.length > 0 ? aboutSettings.artisans.map(a => ({
    name: a.name || '',
    role: a.role || '',
    image: a.imageUrl || 'https://lh3.googleusercontent.com/aida-public/'
  })) : DEFAULT_ARTISANS;

  const showAtelierAbout = aboutSettings.showAtelier ?? true;
  const atelierTitleAbout = aboutSettings.atelierTitle || 'Our Flagship Atelier';
  const atelierCityAbout = aboutSettings.atelierCity || 'Lahore, Pakistan';
  const atelierAddressAbout = aboutSettings.atelierAddress || 'House No. 596‑E\nAskari X\nLahore, 54000';
  const atelierDescriptionAbout = aboutSettings.atelierDescription || 'The principal residence...';

  // Contact Page settings extraction
  const showHeroContact = contactSettings.showHero ?? true;
  const heroTitleContact = contactSettings.heroTitle || 'Contact';
  const heroSubtitleContact = contactSettings.heroSubtitle || 'Connect With Our Brand';
  const heroDescriptionContact = contactSettings.heroDescription || 'Concierge team at your disposal.';
  const heroImageContact = contactSettings.heroImageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfIKML1OXLUbGAoT3U5zg0Z2JDj4quhg7kkAXcTd9n4F1X_zFhKgcMn1dZhW6didVodIIOHeCTpww7l3SYgaOiuaTiq2sfxjolVidc2IalqujahETGX6nFrP1-xssgtfmSS2DbBXdJ1kJR59hRyqu024QRoUMPXxv4zeSCNBX_VbeO6BHfQgafFSwcr-oRZO12ThyrkTx8pqvB3Ri66y_YzzrB6cM30ujmTOTz9jL144ppr7Cq8aau3WFZrtYcafjYfq8ZkLldA3bK';

  const showFormContact = contactSettings.showForm ?? true;
  const formTitleContact = contactSettings.formTitle || 'Contact Us';

  const showServicesContact = contactSettings.showServices ?? true;
  const servicesTitleContact = contactSettings.servicesTitle || 'Client Services';
  const phoneValContact = contactSettings.phone || '+92 344 3413824';
  const emailValContact = contactSettings.email || 'nazishapparels@gmail.com';
  const whatsappValContact = contactSettings.whatsapp || 'Instant assistance';

  const showOutletsContact = contactSettings.showOutlets ?? true;
  const outletsTitleContact = contactSettings.outletsTitle || 'Our Outlets';
  const boutiquesContact = contactSettings.boutiques?.length > 0 ? contactSettings.boutiques.map(b => ({
    city: b.city || '',
    address: b.address || '',
    phone: b.phone || '',
    hours: b.hours || '',
    image: b.imageUrl || 'https://lh3.googleusercontent.com/aida-public/'
  })) : DEFAULT_BOUTIQUES;

  const showConsultationsContact = contactSettings.showConsultations ?? true;
  const consultationsTitleContact = contactSettings.consultationsTitle || 'Private Consultations';
  const consultationsDescriptionContact = contactSettings.consultationsDescription || 'Envisioning a bespoke ensemble...';

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F6FAFE] text-on-surface font-sans">
      {/* Top Header Bar */}
      <div className="h-14 border-b border-[#E1E3E5] bg-white px-4 flex items-center justify-between shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="p-1.5 hover:bg-[#F1F3F5] rounded-lg text-on-surface-variant flex items-center gap-1 font-semibold text-xs transition-colors">
            <ChevronLeft className="w-4 h-4" /> Exit
          </Link>
          <div className="h-4 w-px bg-[#E1E3E5]" />
          <span className="font-bold text-sm text-on-surface tracking-tight flex items-center gap-1.5">
            <Settings className="w-4 h-4 text-primary animate-spin-slow" /> Customizer
          </span>
          <select 
            value={currentPage} 
            onChange={(e) => { setCurrentPage(e.target.value); setSelectedSection(null); }}
            className="bg-[#F1F3F5] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#E1E3E5] focus:outline-none focus:border-primary text-on-surface cursor-pointer ml-2"
          >
            <option value="home">Homepage</option>
            <option value="about">About Us Page</option>
            <option value="contact">Contact Us Page</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-[#F1F3F5] p-0.5 rounded-lg border border-[#E1E3E5] gap-0.5">
            <button onClick={() => setPreviewDevice('desktop')} className={`p-1.5 rounded text-xs transition-all ${previewDevice === 'desktop' ? 'bg-white shadow text-primary font-bold' : 'text-on-surface-variant'}`} title="Desktop View"><Monitor className="w-3.5 h-3.5" /></button>
            <button onClick={() => setPreviewDevice('mobile')} className={`p-1.5 rounded text-xs transition-all ${previewDevice === 'mobile' ? 'bg-white shadow text-primary font-bold' : 'text-on-surface-variant'}`} title="Mobile View"><Smartphone className="w-3.5 h-3.5" /></button>
          </div>

          <Button onClick={handleSave} disabled={isSaving} className="text-xs py-1.5 px-4 font-bold flex items-center gap-1">
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {saveStatus === 'saved' ? 'Saved' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* SINGLE SWAPPING SIDEBAR (WIDTH: 320px) */}
        <div className="w-80 border-r border-[#E1E3E5] bg-white flex flex-col shrink-0 select-none overflow-y-auto no-scrollbar">
          
          {/* STATE A: Show structural tree of sections if nothing is selected */}
          {!selectedSection ? (
            <>
              <div className="px-4 py-3 border-b border-[#E1E3E5] bg-[#FCFDFD] flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Page Sections</span>
                <span className="text-[9px] font-bold text-primary capitalize">{currentPage}</span>
              </div>

              <div className="flex-grow divide-y divide-[#E1E3E5]/40 text-xs">
                {sectionsList[currentPage].map((section) => (
                  <div 
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    className="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB] text-on-surface-variant transition-colors"
                  >
                    <span className="font-medium text-xs text-on-surface">{section.title}</span>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {section.setVisible && (
                        <button 
                          onClick={() => section.setVisible(!section.visible)}
                          className="p-1 hover:bg-[#F1F3F5] rounded text-on-surface-variant"
                        >
                          {section.visible ? <Eye className="w-3.5 h-3.5 text-on-surface-variant" /> : <EyeOff className="w-3.5 h-3.5 text-error" />}
                        </button>
                      )}
                      <ChevronRight className="w-3.5 h-3.5 text-[#C1C3C5]" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* STATE B: Show properties editor with a BACK button */
            <div className="p-4 space-y-4 text-xs flex-grow flex flex-col">
              
              <button 
                onClick={() => setSelectedSection(null)} 
                className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline transition-all mb-2 cursor-pointer self-start"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Back to Sections
              </button>

              <div className="border-b border-[#E1E3E5] pb-2">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wide">
                  {sectionsList[currentPage].find(s => s.id === selectedSection)?.title || 'Section Editor'}
                </h3>
              </div>

              <div className="flex-1 space-y-4">
                
                {/* 1. Hero Banners Form */}
                {selectedSection === 'hero' && (
                  <div className="space-y-4">
                    {homeBanners.map((banner, index) => (
                      <div key={banner._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2 relative">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-black text-[11px]">Slide {index + 1}</span>
                          <button onClick={() => setHomeBanners(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-14 h-8 relative rounded overflow-hidden bg-surface-container border border-[#E1E3E5]">
                            {banner.imageUrl && <Image src={banner.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Upload Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'banner', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={banner.title} onChange={(e) => { const c = [...homeBanners]; c[index].title = e.target.value; setHomeBanners(c); }} placeholder="Heading title" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white" />
                        <input type="text" value={banner.tag} onChange={(e) => { const c = [...homeBanners]; c[index].tag = e.target.value; setHomeBanners(c); }} placeholder="Tag label" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white" />
                        <input type="text" value={banner.href} onChange={(e) => { const c = [...homeBanners]; c[index].href = e.target.value; setHomeBanners(c); }} placeholder="Redirect Link" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white font-mono" />
                        <textarea value={banner.description} onChange={(e) => { const c = [...homeBanners]; c[index].description = e.target.value; setHomeBanners(c); }} placeholder="Description text" rows={2} className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white resize-none" />
                      </div>
                    ))}
                    
                    <label className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Upload & Add Banner
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-banner', 'new')} className="hidden" />
                    </label>
                    {newBanner.imageUrl && (
                      <button onClick={() => {
                        setHomeBanners(p => [...p, { ...newBanner, _key: Math.random().toString(36).substring(2, 9) }]);
                        setNewBanner({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
                      }} className="w-full py-1 bg-primary text-white rounded text-[10px] font-bold">Add Uploaded Slide</button>
                    )}
                  </div>
                )}

                {/* 2. Best Collections Form */}
                {selectedSection === 'best' && (
                  <div className="space-y-4">
                    {homeBest.map((item, index) => (
                      <div key={item._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <input type="text" value={item.title} onChange={(e) => { const c = [...homeBest]; c[index].title = e.target.value; setHomeBest(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[11px] bg-transparent" />
                          <button onClick={() => setHomeBest(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-12 relative rounded border border-[#E1E3E5] bg-surface-container">
                            {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'best', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={item.href} onChange={(e) => { const c = [...homeBest]; c[index].href = e.target.value; setHomeBest(c); }} placeholder="Redirect Link" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white font-mono" />
                      </div>
                    ))}
                    <label className="w-full flex items-center justify-center gap-1 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Upload Card Image
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-best', 'new')} className="hidden" />
                    </label>
                    {newBestCard.imageUrl && (
                      <button onClick={() => {
                        setHomeBest(p => [...p, { ...newBestCard, title: 'New Collection', _key: Math.random().toString(36).substring(2, 9) }]);
                        setNewBestCard({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals' });
                      }} className="w-full py-1 bg-primary text-white text-[10px] font-bold rounded">Add Collection Card</button>
                    )}
                  </div>
                )}

                {/* 3. Popular Categories Form */}
                {selectedSection === 'popular' && (
                  <div className="space-y-4">
                    {homePopular.map((item, index) => (
                      <div key={item._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <input type="text" value={item.name} onChange={(e) => { const c = [...homePopular]; c[index].name = e.target.value; setHomePopular(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[11px] bg-transparent" />
                          <button onClick={() => setHomePopular(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-10 rounded-full relative overflow-hidden bg-surface-container border border-[#E1E3E5]">
                            {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'popular', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={item.link} onChange={(e) => { const c = [...homePopular]; c[index].link = e.target.value; setHomePopular(c); }} placeholder="Slug link" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white font-mono" />
                      </div>
                    ))}
                    <label className="w-full flex items-center justify-center gap-1 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Upload Circle Image
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-popular', 'new')} className="hidden" />
                    </label>
                    {newPopularCard.imageUrl && (
                      <button onClick={() => {
                        setHomePopular(p => [...p, { ...newPopularCard, name: 'New Category', _key: Math.random().toString(36).substring(2, 9) }]);
                        setNewPopularCard({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals' });
                      }} className="w-full py-1 bg-primary text-white text-[10px] font-bold rounded font-body-sm">Add Circle Card</button>
                    )}
                  </div>
                )}

                {/* 4. Showcase Sections Form */}
                {selectedSection === 'sections' && (
                  <div className="space-y-4">
                    {homeSections.map((sec, index) => (
                      <div key={sec._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <input type="text" value={sec.title} onChange={(e) => { const c = [...homeSections]; c[index].title = e.target.value; setHomeSections(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[11px] bg-transparent" />
                          <button onClick={() => setHomeSections(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div>
                            <label className="font-bold text-on-surface-variant block mb-1">Collection Slug</label>
                            <input type="text" value={sec.collectionSlug} onChange={(e) => { const c = [...homeSections]; c[index].collectionSlug = e.target.value; setHomeSections(c); }} className="w-full px-2 py-1 border border-[#E1E3E5] rounded bg-white font-mono" />
                          </div>
                          <div>
                            <label className="font-bold text-on-surface-variant block mb-1">Max Products limit</label>
                            <input type="number" value={sec.maxProducts} onChange={(e) => { const c = [...homeSections]; c[index].maxProducts = Number(e.target.value); setHomeSections(c); }} className="w-full px-2 py-1 border border-[#E1E3E5] rounded bg-white" />
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input type="checkbox" id={`sm-pe-${index}`} checked={sec.showMoreButton} onChange={(e) => { const c = [...homeSections]; c[index].showMoreButton = e.target.checked; setHomeSections(c); }} className="h-3.5 w-3.5 text-primary border-[#E1E3E5] rounded" />
                          <label htmlFor={`sm-pe-${index}`} className="text-[10px] font-bold text-on-surface select-none cursor-pointer">Show "Show More" Button</label>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => {
                      setHomeSections(p => [...p, { title: 'New Showcase', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 }, _key: Math.random().toString(36).substring(2, 9) }]);
                    }} className="w-full border border-[#E1E3E5] py-2 text-center text-primary font-bold hover:bg-primary-container/10 border-dashed rounded-lg">Add Showcase Section</button>
                  </div>
                )}

                {/* 5. About Hero Form */}
                {selectedSection === 'about-hero' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Subtitle / Established</label>
                      <input type="text" value={aboutSettings.heroSubtitle} onChange={(e) => setAboutSettings(p => ({ ...p, heroSubtitle: e.target.value }))} className="w-full px-2 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Heading Title</label>
                      <textarea value={aboutSettings.heroTitle} onChange={(e) => setAboutSettings(p => ({ ...p, heroTitle: e.target.value }))} rows={3} className="w-full px-2 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Hero Image</label>
                      <div className="flex gap-2 items-center mt-1">
                        <div className="w-16 h-10 relative rounded overflow-hidden border border-[#E1E3E5] bg-[#F1F3F5]">
                          {aboutSettings.heroImageUrl && <Image src={aboutSettings.heroImageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                        </div>
                        <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                          Replace Image
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-hero', 'hero')} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. About Heritage Form */}
                {selectedSection === 'about-heritage' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Section Title</label>
                      <input type="text" value={aboutSettings.heritageTitle} onChange={(e) => setAboutSettings(p => ({ ...p, heritageTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Heritage Content Text</label>
                      <textarea value={aboutSettings.heritageText} onChange={(e) => setAboutSettings(p => ({ ...p, heritageText: e.target.value }))} rows={5} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div>
                        <label className="font-bold text-on-surface-variant block mb-1">Image 1</label>
                        <label className="w-full flex items-center justify-center py-2 border border-dashed border-[#E1E3E5] rounded hover:bg-surface-container cursor-pointer font-bold">
                          Upload
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-heritage1', 'h1')} className="hidden" />
                        </label>
                      </div>
                      <div>
                        <label className="font-bold text-on-surface-variant block mb-1">Image 2</label>
                        <label className="w-full flex items-center justify-center py-2 border border-dashed border-[#E1E3E5] rounded hover:bg-surface-container cursor-pointer font-bold">
                          Upload
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-heritage2', 'h2')} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. About Journey Form */}
                {selectedSection === 'about-journey' && (
                  <div className="space-y-4">
                    {aboutSettings.milestones.map((m, idx) => (
                      <div key={idx} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-1.5 relative">
                        <div className="flex justify-between items-center">
                          <input type="text" value={m.year} onChange={(e) => {
                            const c = [...aboutSettings.milestones]; c[idx].year = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                          }} className="font-bold text-secondary text-[11px] border-b border-transparent focus:border-primary focus:outline-none w-16" />
                          <button onClick={() => {
                            const c = aboutSettings.milestones.filter((_, i) => i !== idx); setAboutSettings(p => ({ ...p, milestones: c }));
                          }} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <input type="text" value={m.title} onChange={(e) => {
                          const c = [...aboutSettings.milestones]; c[idx].title = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                        }} placeholder="Milestone Title" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <textarea value={m.description} onChange={(e) => {
                          const c = [...aboutSettings.milestones]; c[idx].description = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                        }} placeholder="Description text" rows={2} className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded resize-none" />
                      </div>
                    ))}
                    <button onClick={() => {
                      setAboutSettings(p => ({ ...p, milestones: [...p.milestones, { year: '2026', title: 'New milestone', description: 'Description text...' }] }));
                    }} className="w-full py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg text-center hover:bg-primary-container/10">Add Milestone Card</button>
                  </div>
                )}

                {/* 8. About Artisans Form */}
                {selectedSection === 'about-artisans' && (
                  <div className="space-y-4">
                    <div>
                      <label className="font-bold text-on-surface-variant">Artisans Title</label>
                      <input type="text" value={aboutSettings.artisansTitle} onChange={(e) => setAboutSettings(p => ({ ...p, artisansTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded mt-1 bg-white" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Description Subtitle</label>
                      <textarea value={aboutSettings.artisansSubtitle} onChange={(e) => setAboutSettings(p => ({ ...p, artisansSubtitle: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded mt-1 bg-white resize-none" />
                    </div>
                    {aboutSettings.artisans.map((artisan, index) => (
                      <div key={artisan._key || index} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[10px] text-black">Member {index + 1}</span>
                          <button onClick={() => {
                            const c = aboutSettings.artisans.filter((_, i) => i !== index); setAboutSettings(p => ({ ...p, artisans: c }));
                          }} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-12 relative rounded border border-[#E1E3E5] bg-surface-container">
                            {artisan.imageUrl && <Image src={artisan.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Change Photo
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-artisan', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={artisan.name} onChange={(e) => {
                          const c = [...aboutSettings.artisans]; c[index].name = e.target.value; setAboutSettings(p => ({ ...p, artisans: c }));
                        }} placeholder="Artisan Name" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <input type="text" value={artisan.role} onChange={(e) => {
                          const c = [...aboutSettings.artisans]; c[index].role = e.target.value; setAboutSettings(p => ({ ...p, artisans: c }));
                        }} placeholder="Artisan Role" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                      </div>
                    ))}
                    <label className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Upload Portrait
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-artisan', 'new')} className="hidden" />
                    </label>
                  </div>
                )}

                {/* 9. About Atelier Form */}
                {selectedSection === 'about-atelier' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Atelier Title</label>
                      <input type="text" value={aboutSettings.atelierTitle} onChange={(e) => setAboutSettings(p => ({ ...p, atelierTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Atelier Location/City</label>
                      <input type="text" value={aboutSettings.atelierCity} onChange={(e) => setAboutSettings(p => ({ ...p, atelierCity: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Address Details</label>
                      <textarea value={aboutSettings.atelierAddress} onChange={(e) => setAboutSettings(p => ({ ...p, atelierAddress: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Flagship Description</label>
                      <textarea value={aboutSettings.atelierDescription} onChange={(e) => setAboutSettings(p => ({ ...p, atelierDescription: e.target.value }))} rows={4} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                  </div>
                )}

                {/* 10. Contact Hero Form */}
                {selectedSection === 'contact-hero' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Main Title</label>
                      <input type="text" value={contactSettings.heroTitle} onChange={(e) => setContactSettings(p => ({ ...p, heroTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Subtitle Header</label>
                      <input type="text" value={contactSettings.heroSubtitle} onChange={(e) => setContactSettings(p => ({ ...p, heroSubtitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant font-body-sm block mb-1">Background Image</label>
                      <label className="w-full flex items-center justify-center py-2 border border-dashed border-[#E1E3E5] rounded hover:bg-surface-container cursor-pointer font-bold">
                        Upload
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'contact-hero', 'hero')} className="hidden" />
                      </label>
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Intro Description</label>
                      <textarea value={contactSettings.heroDescription} onChange={(e) => setContactSettings(p => ({ ...p, heroDescription: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                  </div>
                )}

                {/* 11. Contact Form Form */}
                {selectedSection === 'contact-form' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Form Title</label>
                      <input type="text" value={contactSettings.formTitle} onChange={(e) => setContactSettings(p => ({ ...p, formTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                  </div>
                )}

                {/* 12. Contact Services Form */}
                {selectedSection === 'contact-services' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Box Heading Title</label>
                      <input type="text" value={contactSettings.servicesTitle} onChange={(e) => setContactSettings(p => ({ ...p, servicesTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Phone Number</label>
                      <input type="text" value={contactSettings.phone} onChange={(e) => setContactSettings(p => ({ ...p, phone: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Email Address</label>
                      <input type="text" value={contactSettings.email} onChange={(e) => setContactSettings(p => ({ ...p, email: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">WhatsApp Subtitle text</label>
                      <input type="text" value={contactSettings.whatsapp} onChange={(e) => setContactSettings(p => ({ ...p, whatsapp: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                  </div>
                )}

                {/* 13. Contact Outlets Form */}
                {selectedSection === 'contact-outlets' && (
                  <div className="space-y-4">
                    <div>
                      <label className="font-bold text-on-surface-variant">Section Title</label>
                      <input type="text" value={contactSettings.outletsTitle} onChange={(e) => setContactSettings(p => ({ ...p, outletsTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    {contactSettings.boutiques.map((boutique, index) => (
                      <div key={boutique._key || index} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-primary">{boutique.city || `Outlet ${index + 1}`}</span>
                          <button onClick={() => {
                            const c = contactSettings.boutiques.filter((_, i) => i !== index); setContactSettings(p => ({ ...p, boutiques: c }));
                          }} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-10 relative rounded border border-[#E1E3E5] bg-surface-container">
                            {boutique.imageUrl && <Image src={boutique.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'contact-boutique', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={boutique.city} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].city = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="City Name" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <textarea value={boutique.address} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].address = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Address" rows={2} className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded resize-none" />
                        <input type="text" value={boutique.phone} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].phone = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Phone" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <input type="text" value={boutique.hours} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].hours = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Operating Hours" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                      </div>
                    ))}
                    <label className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Upload Outlet Image
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-boutique', 'new')} className="hidden" />
                    </label>
                  </div>
                )}

                {/* 14. Contact Consultations Form */}
                {selectedSection === 'contact-consultations' && (
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">CTA Title</label>
                      <input type="text" value={contactSettings.consultationsTitle} onChange={(e) => setContactSettings(p => ({ ...p, consultationsTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">CTA Description Text</label>
                      <textarea value={contactSettings.consultationsDescription} onChange={(e) => setContactSettings(p => ({ ...p, consultationsDescription: e.target.value }))} rows={5} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}
        </div>

        {/* WEB PREVIEW PANEL (CENTER/FLEX-1) — NOW OCCUPIES ALL REMAINING SPACE */}
        <div className="flex-1 bg-[#F0F2F5] p-5 overflow-y-auto flex justify-center items-start no-scrollbar">
          <div className={`w-full bg-white rounded-xl shadow-lg border border-[#E1E3E5] overflow-hidden flex flex-col min-h-[500px] transition-all duration-300 ${previewDevice === 'mobile' ? 'max-w-[360px]' : 'max-w-5xl'}`}>
            {/* Mock address bar */}
            <div className="h-9 bg-white border-b border-[#E1E3E5] px-3 flex items-center justify-between select-none shrink-0">
              <div className="flex gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="bg-[#F1F3F5] text-[9px] text-on-surface-variant/75 px-8 py-1 rounded-md border border-[#E1E3E5] truncate font-mono">
                {`https://yourstore.com/${currentPage === 'home' ? '' : currentPage}`}
              </div>
              <div className="w-10" />
            </div>

            {/* Mock Viewport */}
            <div className="flex-grow overflow-y-auto max-h-[560px] bg-white no-scrollbar">
              
              {/* HOME VIEWPORT */}
              {currentPage === 'home' && (
                <div className="text-xs">
                  {/* Hero carousel */}
                  <div className={`relative aspect-[2.4/1] w-full bg-[#f6f4ef] overflow-hidden flex items-center justify-center border-b border-[#E1E3E5] cursor-pointer ${selectedSection === 'hero' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('hero')}>
                    {homeBanners.length > 0 && homeBanners[0].imageUrl ? (
                      <>
                        <Image src={homeBanners[0].imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        <div className="absolute inset-0 bg-black/35 flex flex-col justify-center px-8 text-white">
                          <span className="text-[9px] tracking-wider uppercase">{homeBanners[0].tag}</span>
                          <h2 className="text-xl font-bold font-serif leading-tight mt-0.5">{homeBanners[0].title}</h2>
                          <p className="text-[8px] mt-0.5 opacity-90 max-w-xs">{homeBanners[0].description}</p>
                        </div>
                      </>
                    ) : (
                      <div className="text-on-surface-variant/40 flex flex-col items-center"><ImageIcon className="w-6 h-6 mb-1" /><span>Hero Slideshow Mock</span></div>
                    )}
                  </div>

                  {/* Best Categories */}
                  <div className={`p-6 space-y-3 cursor-pointer ${selectedSection === 'best' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('best')}>
                    <h3 className="font-bold text-sm text-black">Best Collections</h3>
                    <div className="grid grid-cols-4 gap-4">
                      {(homeBest.length > 0 ? homeBest : DEFAULT_BEST_CATEGORIES).slice(0, 4).map((item, i) => (
                        <div key={i} className="aspect-[0.75] relative bg-surface-container rounded-lg overflow-hidden border border-[#E1E3E5]">
                          {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          <div className="absolute inset-0 bg-black/40 flex items-end p-3 text-white">
                            <span className="font-bold text-[10px]">{item.title || 'Category'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Categories */}
                  <div className={`p-6 space-y-3 border-t border-[#E1E3E5]/50 cursor-pointer ${selectedSection === 'popular' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('popular')}>
                    <h3 className="font-bold text-sm text-black">Popular Categories</h3>
                    <div className="flex gap-4 overflow-x-auto pb-1 no-scrollbar">
                      {(homePopular.length > 0 ? homePopular : DEFAULT_POPULAR_CATEGORIES).map((item, i) => (
                        <div key={i} className="flex flex-col items-center shrink-0">
                          <div className="w-14 h-14 rounded-full relative overflow-hidden bg-surface-container border border-secondary/20">
                            {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <span className="text-[9px] font-bold mt-1.5 uppercase tracking-wider text-primary">{item.name || 'Category'}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product Showcase Sections */}
                  {(homeSections.length > 0 ? homeSections : DEFAULT_PRODUCT_SECTIONS).map((sec, i) => (
                    <div key={i} className={`p-6 border-t border-[#E1E3E5]/50 space-y-3 cursor-pointer ${selectedSection === 'sections' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('sections')}>
                      <div>
                        <h3 className="font-bold text-sm text-black">{sec.title}</h3>
                        <p className="text-[9px] text-on-surface-variant/80 tracking-widest uppercase">Featured Styles</p>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((_, j) => (
                          <div key={j} className="bg-surface-container-low border border-[#E1E3E5] rounded-lg p-2.5 flex flex-col gap-2">
                            <div className="aspect-[3/4] bg-surface-container-high relative rounded overflow-hidden">
                              <div className="absolute inset-0 bg-black/5 flex items-center justify-center text-on-surface-variant/20 text-lg">👕</div>
                            </div>
                            <div className="space-y-0.5">
                              <div className="font-bold text-[10px] text-black">Sample Product</div>
                              <div className="text-[10px] text-secondary">PKR 4,500</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      {sec.showMoreButton && (
                        <div className="flex justify-center pt-2">
                          <button className="border border-primary text-primary px-4 py-1 text-[9px] uppercase tracking-wider">Show More</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* ABOUT VIEWPORT */}
              {currentPage === 'about' && (
                <div className="text-xs">
                  {showHeroAbout && (
                    <div className={`relative h-60 w-full bg-black overflow-hidden flex items-center px-6 cursor-pointer ${selectedSection === 'about-hero' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('about-hero')}>
                      <Image src={heroImageAbout} alt="" fill style={{ objectFit: 'cover' }} className="opacity-60" unoptimized />
                      <div className="relative z-10 text-white max-w-sm">
                        <span className="text-[9px] uppercase text-secondary tracking-widest block mb-2">{heroSubtitleAbout}</span>
                        <h2 className="text-xl font-bold font-serif leading-tight whitespace-pre-line">{heroTitleAbout}</h2>
                      </div>
                    </div>
                  )}

                  {showHeritageAbout && (
                    <div className={`p-6 bg-white space-y-4 cursor-pointer ${selectedSection === 'about-heritage' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('about-heritage')}>
                      <h3 className="font-bold text-base text-black border-b border-[#E1E3E5] pb-2">{heritageTitleAbout}</h3>
                      <p className="text-on-surface-variant text-[11px] leading-relaxed whitespace-pre-line">{heritageTextAbout}</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-[3/4] relative bg-surface-container rounded overflow-hidden">
                          <Image src={heritageImage1About} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        </div>
                        <div className="aspect-[3/4] relative bg-surface-container rounded overflow-hidden">
                          <Image src={heritageImage2About} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        </div>
                      </div>
                    </div>
                  )}

                  {showJourneyAbout && (
                    <div className={`p-6 bg-surface-container-lowest space-y-6 cursor-pointer ${selectedSection === 'about-journey' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('about-journey')}>
                      <h3 className="font-bold text-base text-black text-center">The Journey</h3>
                      <div className="space-y-4 max-w-md mx-auto">
                        {milestonesAbout.map((milestone, idx) => (
                          <div key={idx} className="flex gap-4 text-[10px]">
                            <span className="font-bold text-secondary text-xs">{milestone.year}</span>
                            <div>
                              <h4 className="font-bold text-black">{milestone.title}</h4>
                              <p className="text-on-surface-variant mt-0.5">{milestone.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {showArtisansAbout && (
                    <div className={`p-6 bg-white space-y-6 cursor-pointer ${selectedSection === 'about-artisans' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('about-artisans')}>
                      <div className="space-y-1">
                        <h3 className="font-bold text-base text-black leading-tight whitespace-pre-line">{artisansTitleAbout}</h3>
                        <p className="text-[10px] text-on-surface-variant/80">{artisansSubtitleAbout}</p>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {artisansAbout.slice(0, 3).map((artisan, idx) => (
                          <div key={idx} className="text-center">
                            <div className="aspect-[3/4] relative bg-surface-container rounded overflow-hidden border border-[#E1E3E5]">
                              {artisan.image && <Image src={artisan.image} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                            </div>
                            <div className="font-bold text-[10px] mt-2 text-black truncate">{artisan.name}</div>
                            <div className="text-[9px] text-on-surface-variant truncate">{artisan.role}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {showAtelierAbout && (
                    <div className={`p-8 bg-primary text-on-primary text-center cursor-pointer ${selectedSection === 'about-atelier' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('about-atelier')}>
                      <h3 className="font-bold text-base">{atelierTitleAbout}</h3>
                      <div className="w-12 h-px bg-secondary mx-auto my-3" />
                      <div className="bg-white/5 border border-white/10 rounded p-4 max-w-sm mx-auto text-[10px]">
                        <h4 className="font-bold text-secondary-fixed mb-1">{atelierCityAbout}</h4>
                        <p className="opacity-85 whitespace-pre-line">{atelierAddressAbout}</p>
                        <p className="opacity-90 mt-2">{atelierDescriptionAbout}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* CONTACT VIEWPORT */}
              {currentPage === 'contact' && (
                <div className="text-xs">
                  {showHeroContact && (
                    <div className={`relative h-48 w-full bg-black overflow-hidden flex items-center justify-center text-center px-6 cursor-pointer ${selectedSection === 'contact-hero' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('contact-hero')}>
                      <Image src={heroImageContact} alt="" fill style={{ objectFit: 'cover' }} className="opacity-60" unoptimized />
                      <div className="relative z-10 text-white max-w-md">
                        <span className="text-[9px] uppercase tracking-widest text-white/90 block mb-2">{heroSubtitleContact}</span>
                        <h2 className="text-xl font-bold font-serif leading-tight">{heroTitleContact}</h2>
                        <p className="text-[9px] mt-1 opacity-85 max-w-xs mx-auto">{heroDescriptionContact}</p>
                      </div>
                    </div>
                  )}

                  <div className="p-6 bg-white grid grid-cols-1 md:grid-cols-2 gap-6">
                    {showFormContact && (
                      <div className={`p-4 border border-secondary/10 rounded space-y-4 cursor-pointer ${selectedSection === 'contact-form' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('contact-form')}>
                        <h3 className="font-bold text-sm text-black">{formTitleContact}</h3>
                        <div className="space-y-2">
                          <input type="text" placeholder="Full Name" className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[9px]" disabled />
                          <input type="email" placeholder="Email" className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[9px]" disabled />
                          <textarea placeholder="Your Inquiry..." rows={2} className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[9px] resize-none" disabled />
                        </div>
                      </div>
                    )}

                    {showServicesContact && (
                      <div className={`bg-secondary-container/10 p-4 border border-secondary/10 rounded space-y-4 cursor-pointer ${selectedSection === 'contact-services' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('contact-services')}>
                        <h3 className="font-bold text-sm text-black">{servicesTitleContact}</h3>
                        <div className="space-y-3 text-[9px]">
                          {phoneValContact && <div className="flex gap-2"><Phone className="w-3.5 h-3.5" /><div><span className="font-bold block">Call Us</span><span className="text-on-surface-variant">{phoneValContact}</span></div></div>}
                          {emailValContact && <div className="flex gap-2"><Mail className="w-3.5 h-3.5" /><div><span className="font-bold block">Email</span><span className="text-on-surface-variant">{emailValContact}</span></div></div>}
                          {whatsappValContact && <div className="flex gap-2"><MessageCircle className="w-3.5 h-3.5" /><div><span className="font-bold block">WhatsApp</span><span className="text-on-surface-variant">{whatsappValContact}</span></div></div>}
                        </div>
                      </div>
                    )}
                  </div>

                  {showOutletsContact && (
                    <div className={`p-6 bg-white border-t border-[#E1E3E5]/50 space-y-4 cursor-pointer ${selectedSection === 'contact-outlets' ? 'ring-2 ring-primary ring-inset bg-primary-container/5' : ''}`} onClick={() => setSelectedSection('contact-outlets')}>
                      <h3 className="font-bold text-sm text-black border-b border-[#E1E3E5] pb-2">{outletsTitleContact}</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {boutiquesContact.slice(0, 2).map((outlet, idx) => (
                          <div key={idx} className="p-2 border border-[#E1E3E5] rounded-lg space-y-2">
                            <div className="aspect-[4/3] bg-surface-container relative rounded overflow-hidden">
                              {outlet.image && <Image src={outlet.image} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                            </div>
                            <div className="space-y-1 text-[9px]">
                              <div className="font-bold text-black">{outlet.city}</div>
                              <div className="text-on-surface-variant line-clamp-1">{outlet.address}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {showConsultationsContact && (
                    <div className={`p-8 bg-surface-container-lowest text-center border-t border-[#E1E3E5]/50 cursor-pointer ${selectedSection === 'contact-consultations' ? 'ring-2 ring-primary ring-inset' : ''}`} onClick={() => setSelectedSection('contact-consultations')}>
                      <Star className="text-secondary mx-auto w-5 h-5 mb-2 animate-pulse" fill="currentColor" />
                      <h3 className="font-bold text-xs text-black">{consultationsTitleContact}</h3>
                      <p className="text-on-surface-variant text-[9px] max-w-sm mx-auto mt-1 leading-relaxed">{consultationsDescriptionContact}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PageCustomizer;
