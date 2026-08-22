// app/admin/(pages)/settings/pages/page.jsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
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
  ChevronDown,
  ChevronUp,
  Smartphone,
  Monitor,
  Phone,
  Mail,
  MessageCircle,
  Star,
  Check
} from 'lucide-react';
import Button from '../../../../_components/Admin/Button';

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

const PagesSettingsPage = () => {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'about' | 'contact'
  const [expandedSection, setExpandedSection] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop'); // 'desktop' | 'mobile'

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [uploadingIndex, setUploadingIndex] = useState(null);

  // Dynamic States reflecting Sanity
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

  // Forms for adding new list items
  const [newBanner, setNewBanner] = useState({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
  const [newBestCard, setNewBestCard] = useState({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals' });
  const [newPopularCard, setNewPopularCard] = useState({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals' });
  const [newShowcase, setNewShowcase] = useState({ title: '', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } });
  
  const [newMilestone, setNewMilestone] = useState({ year: '', title: '', description: '' });
  const [newArtisan, setNewArtisan] = useState({ imageAssetRef: '', imageUrl: '', name: '', role: '' });
  const [newBoutique, setNewBoutique] = useState({ imageAssetRef: '', imageUrl: '', city: '', address: '', phone: '', hours: '' });

  const fileInputRef = useRef(null);

  // Load Settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/settings/general', { credentials: 'include' });
        const result = await res.json();
        if (result.success && result.settings) {
          const s = result.settings;

          // Homepage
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

          setHomeBest(((s.homepageBestCategories || [])).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            title: item.title || '',
            href: item.href || '',
            alt: item.image?.alt || ''
          })));

          setHomePopular(((s.homepagePopularCategories || [])).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            name: item.name || '',
            link: item.link || '',
            alt: item.image?.alt || ''
          })));

          setHomeSections(((s.homepageProductsSections || [])).map(sec => ({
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

          // About Page Settings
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

          // Contact Page Settings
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
        // Handle upload matches
        if (type === 'new-banner') setNewBanner(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-best') setNewBestCard(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-popular') setNewPopularCard(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-artisan') setNewArtisan(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        if (type === 'new-boutique') setNewBoutique(p => ({ ...p, imageAssetRef: data.public_id, imageUrl: data.url }));
        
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
      // Home Page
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

      // About Page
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

      // Contact Page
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
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-on-surface-variant text-sm font-semibold">Loading Customizer...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] overflow-hidden -m-3 md:-m-4">
      {/* Customizer Top Header Bar */}
      <div className="h-14 border-b border-[#E1E3E5] bg-white px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5 text-primary" />
          <span className="font-bold text-sm tracking-tight text-on-surface">Page Customizer</span>
          
          <div className="h-4 w-px bg-[#E1E3E5] mx-1" />

          {/* Select Page Dropdown */}
          <select 
            value={currentPage} 
            onChange={(e) => { setCurrentPage(e.target.value); setExpandedSection(null); }}
            className="bg-[#F1F3F5] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#E1E3E5] focus:outline-none focus:border-primary text-on-surface cursor-pointer"
          >
            <option value="home">Home Page</option>
            <option value="about">About Us Page</option>
            <option value="contact">Contact Us Page</option>
          </select>
        </div>

        {/* Device toggle and Save */}
        <div className="flex items-center gap-3">
          <div className="flex bg-[#F1F3F5] p-1 rounded-lg border border-[#E1E3E5] gap-1">
            <button 
              onClick={() => setPreviewDevice('desktop')}
              className={`p-1.5 rounded transition-all cursor-pointer ${previewDevice === 'desktop' ? 'bg-white shadow text-primary' : 'text-on-surface-variant'}`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => setPreviewDevice('mobile')}
              className={`p-1.5 rounded transition-all cursor-pointer ${previewDevice === 'mobile' ? 'bg-white shadow text-primary' : 'text-on-surface-variant'}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1.5 text-xs py-1.5 px-4 font-bold"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {saveStatus === 'saved' ? 'Saved!' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Main Split Screen Container */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT PANEL: Narrow Padded Settings Editor */}
        <div className="w-80 border-r border-[#E1E3E5] bg-white flex flex-col overflow-y-auto shrink-0 select-none no-scrollbar">
          
          {/* Editor Header */}
          <div className="px-4 py-3 border-b border-[#E1E3E5] bg-[#FCFDFD] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Sections</span>
            <span className="text-[10px] font-semibold text-primary capitalize">{currentPage} page</span>
          </div>

          {/* Section accordions based on selected page */}
          <div className="flex-1 divide-y divide-[#E1E3E5] text-xs">
            
            {/* HOME PAGE CONTROLS */}
            {currentPage === 'home' && (
              <>
                {/* 1. Hero Slideshow Banner */}
                <CustomizerSection
                  title="Hero Banners Slideshow"
                  visible={true}
                  expanded={expandedSection === 'hero'}
                  onToggle={() => setExpandedSection(expandedSection === 'hero' ? null : 'hero')}
                >
                  <div className="space-y-4">
                    {homeBanners.map((banner, index) => (
                      <div key={banner._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2 relative group/item">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-primary">Slide {index + 1}</span>
                          <div className="flex gap-1">
                            <button onClick={() => {
                              if (index === 0) return;
                              setHomeBanners(p => { const c = [...p]; const t = c[index]; c[index] = c[index - 1]; c[index - 1] = t; return c; });
                            }} className="p-1 hover:bg-surface-container-high rounded"><ArrowUp className="w-3 h-3" /></button>
                            <button onClick={() => {
                              if (index === homeBanners.length - 1) return;
                              setHomeBanners(p => { const c = [...p]; const t = c[index]; c[index] = c[index + 1]; c[index + 1] = t; return c; });
                            }} className="p-1 hover:bg-surface-container-high rounded"><ArrowDown className="w-3 h-3" /></button>
                            <button onClick={() => setHomeBanners(p => p.filter((_, i) => i !== index))} className="p-1 hover:bg-error-container/20 text-error rounded ml-2"><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </div>

                        <div className="flex gap-2 items-center">
                          <div className="w-14 h-8 relative rounded overflow-hidden bg-surface-container-high border border-[#E1E3E5]">
                            {banner.imageUrl ? <Image src={banner.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-2 text-on-surface-variant/40" />}
                          </div>
                          <label className="text-[10px] font-bold text-primary hover:underline cursor-pointer">
                            Upload Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'banner', index)} className="hidden" />
                          </label>
                        </div>

                        <input type="text" value={banner.href} onChange={(e) => { const c = [...homeBanners]; c[index].href = e.target.value; setHomeBanners(c); }} placeholder="Link" className="w-full px-2 py-1 text-[11px] border border-[#E1E3E5] rounded bg-white" />
                        <input type="text" value={banner.title} onChange={(e) => { const c = [...homeBanners]; c[index].title = e.target.value; setHomeBanners(c); }} placeholder="Heading" className="w-full px-2 py-1 text-[11px] border border-[#E1E3E5] rounded bg-white" />
                        <input type="text" value={banner.tag} onChange={(e) => { const c = [...homeBanners]; c[index].tag = e.target.value; setHomeBanners(c); }} placeholder="Tag" className="w-full px-2 py-1 text-[11px] border border-[#E1E3E5] rounded bg-white" />
                      </div>
                    ))}
                    
                    {/* Add slide button */}
                    <div className="pt-2 border-t border-dashed border-[#E1E3E5] flex justify-between items-center">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F1F3F5] rounded border border-[#E1E3E5] text-[10px] font-bold cursor-pointer hover:bg-[#E1E3E5] transition-colors">
                        <Plus className="w-3.5 h-3.5" /> Upload & Add Slide
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-banner', 'new')} className="hidden" />
                      </label>
                      {newBanner.imageUrl && (
                        <button onClick={() => {
                          setHomeBanners(p => [...p, { ...newBanner, _key: Math.random().toString(36).substring(2, 9) }]);
                          setNewBanner({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
                        }} className="text-[10px] font-bold text-primary flex items-center gap-1">
                          <Check className="w-3 h-3" /> Add Now
                        </button>
                      )}
                    </div>
                  </div>
                </CustomizerSection>

                {/* 2. Best Collections Grid */}
                <CustomizerSection
                  title="Best Collections Section"
                  visible={true}
                  expanded={expandedSection === 'best'}
                  onToggle={() => setExpandedSection(expandedSection === 'best' ? null : 'best')}
                >
                  <div className="space-y-4">
                    {homeBest.map((item, index) => (
                      <div key={item._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <input type="text" value={item.title} onChange={(e) => { const c = [...homeBest]; c[index].title = e.target.value; setHomeBest(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[11px] bg-transparent text-on-surface" />
                          <button onClick={() => setHomeBest(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-12 relative rounded overflow-hidden bg-surface-container-high border border-[#E1E3E5]">
                            {item.imageUrl ? <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-4 text-on-surface-variant/40" />}
                          </div>
                          <label className="text-[10px] font-bold text-primary hover:underline cursor-pointer">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'best', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={item.href} onChange={(e) => { const c = [...homeBest]; c[index].href = e.target.value; setHomeBest(c); }} placeholder="Link" className="w-full px-2 py-1 text-[10px] border border-[#E1E3E5] rounded bg-white font-mono" />
                      </div>
                    ))}
                    
                    <div className="pt-2 border-t border-dashed border-[#E1E3E5] flex justify-between items-center">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F1F3F5] rounded border border-[#E1E3E5] text-[10px] font-bold cursor-pointer hover:bg-[#E1E3E5]">
                        <Plus className="w-3.5 h-3.5" /> Upload Category
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-best', 'new')} className="hidden" />
                      </label>
                      {newBestCard.imageUrl && (
                        <button onClick={() => {
                          setHomeBest(p => [...p, { ...newBestCard, title: 'New Category', _key: Math.random().toString(36).substring(2, 9) }]);
                          setNewBestCard({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals' });
                        }} className="text-[10px] font-bold text-primary">Add Now</button>
                      )}
                    </div>
                  </div>
                </CustomizerSection>

                {/* 3. Popular Categories Slider */}
                <CustomizerSection
                  title="Popular Categories"
                  visible={true}
                  expanded={expandedSection === 'popular'}
                  onToggle={() => setExpandedSection(expandedSection === 'popular' ? null : 'popular')}
                >
                  <div className="space-y-4">
                    {homePopular.map((item, index) => (
                      <div key={item._key} className="flex items-center gap-2 p-2 bg-surface-container-low border border-[#E1E3E5] rounded-lg">
                        <div className="w-8 h-8 rounded-full relative overflow-hidden bg-surface-container-high border border-[#E1E3E5]">
                          {item.imageUrl ? <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-3 h-3 m-auto mt-2.5 text-on-surface-variant/40" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <input type="text" value={item.name} onChange={(e) => { const c = [...homePopular]; c[index].name = e.target.value; setHomePopular(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[10px] w-full bg-transparent" />
                        </div>
                        <button onClick={() => setHomePopular(p => p.filter((_, i) => i !== index))} className="text-error shrink-0"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    ))}
                    
                    <div className="pt-2 border-t border-dashed border-[#E1E3E5] flex justify-between items-center">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F1F3F5] rounded border border-[#E1E3E5] text-[10px] font-bold cursor-pointer hover:bg-[#E1E3E5]">
                        <Plus className="w-3.5 h-3.5" /> Upload Image
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-popular', 'new')} className="hidden" />
                      </label>
                      {newPopularCard.imageUrl && (
                        <button onClick={() => {
                          setHomePopular(p => [...p, { ...newPopularCard, name: 'New Item', _key: Math.random().toString(36).substring(2, 9) }]);
                          setNewPopularCard({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals' });
                        }} className="text-[10px] font-bold text-primary">Add Now</button>
                      )}
                    </div>
                  </div>
                </CustomizerSection>

                {/* 4. Showcase Sections Layout */}
                <CustomizerSection
                  title="Showcase Sections"
                  visible={true}
                  expanded={expandedSection === 'sections'}
                  onToggle={() => setExpandedSection(expandedSection === 'sections' ? null : 'sections')}
                >
                  <div className="space-y-4">
                    {homeSections.map((sec, index) => (
                      <div key={sec._key} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <input type="text" value={sec.title} onChange={(e) => { const c = [...homeSections]; c[index].title = e.target.value; setHomeSections(c); }} className="font-bold border-b border-transparent focus:border-primary focus:outline-none text-[11px] bg-transparent" />
                          <button onClick={() => setHomeSections(p => p.filter((_, i) => i !== index))} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div>
                            <label className="font-bold text-on-surface-variant">Collection Slug</label>
                            <input type="text" value={sec.collectionSlug} onChange={(e) => { const c = [...homeSections]; c[index].collectionSlug = e.target.value; setHomeSections(c); }} className="w-full px-2 py-1 border border-[#E1E3E5] rounded bg-white" />
                          </div>
                          <div>
                            <label className="font-bold text-on-surface-variant">Product Limit</label>
                            <input type="number" value={sec.maxProducts} onChange={(e) => { const c = [...homeSections]; c[index].maxProducts = Number(e.target.value); setHomeSections(c); }} className="w-full px-2 py-1 border border-[#E1E3E5] rounded bg-white" />
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <input type="checkbox" id={`sm-c-${index}`} checked={sec.showMoreButton} onChange={(e) => { const c = [...homeSections]; c[index].showMoreButton = e.target.checked; setHomeSections(c); }} />
                          <label htmlFor={`sm-c-${index}`} className="text-[10px] font-bold text-on-surface cursor-pointer select-none">Show More Button</label>
                        </div>
                      </div>
                    ))}

                    <button onClick={() => {
                      setHomeSections(p => [...p, { title: 'New Showcase', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 }, _key: Math.random().toString(36).substring(2, 9) }]);
                    }} className="w-full flex items-center justify-center gap-1 px-3 py-2 border border-dashed border-[#E1E3E5] text-[10px] font-bold text-primary rounded-lg hover:bg-primary-container/10">
                      <Plus className="w-3 h-3" /> Add Showcase Section
                    </button>
                  </div>
                </CustomizerSection>
              </>
            )}

            {/* ABOUT PAGE CONTROLS */}
            {currentPage === 'about' && (
              <>
                {/* 1. About Hero Section */}
                <CustomizerSection
                  title="Hero Section"
                  visible={aboutSettings.showHero}
                  onVisibilityToggle={(v) => setAboutSettings(p => ({ ...p, showHero: v }))}
                  expanded={expandedSection === 'about-hero'}
                  onToggle={() => setExpandedSection(expandedSection === 'about-hero' ? null : 'about-hero')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Subtitle/Establishment</label>
                      <input type="text" value={aboutSettings.heroSubtitle} onChange={(e) => setAboutSettings(p => ({ ...p, heroSubtitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Main Heading</label>
                      <textarea value={aboutSettings.heroTitle} onChange={(e) => setAboutSettings(p => ({ ...p, heroTitle: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Hero Image</label>
                      <div className="flex gap-2 items-center mt-1">
                        <div className="w-16 h-10 relative rounded overflow-hidden border border-[#E1E3E5] bg-[#F1F3F5]">
                          {aboutSettings.heroImageUrl ? <Image src={aboutSettings.heroImageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-3 text-on-surface-variant/40" />}
                        </div>
                        <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                          Replace Image
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-hero', 'hero')} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                </CustomizerSection>

                {/* 2. About Heritage Section */}
                <CustomizerSection
                  title="Heritage Section"
                  visible={aboutSettings.showHeritage}
                  onVisibilityToggle={(v) => setAboutSettings(p => ({ ...p, showHeritage: v }))}
                  expanded={expandedSection === 'about-heritage'}
                  onToggle={() => setExpandedSection(expandedSection === 'about-heritage' ? null : 'about-heritage')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Section Title</label>
                      <input type="text" value={aboutSettings.heritageTitle} onChange={(e) => setAboutSettings(p => ({ ...p, heritageTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Heritage Content text</label>
                      <textarea value={aboutSettings.heritageText} onChange={(e) => setAboutSettings(p => ({ ...p, heritageText: e.target.value }))} rows={4} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Gallery Image 1</label>
                      <div className="flex gap-2 items-center mt-1">
                        <div className="w-12 h-16 relative border border-[#E1E3E5] bg-[#F1F3F5] rounded">
                          {aboutSettings.heritageImage1Url ? <Image src={aboutSettings.heritageImage1Url} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-6" />}
                        </div>
                        <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                          Change
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-heritage1', 'h1')} className="hidden" />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Gallery Image 2</label>
                      <div className="flex gap-2 items-center mt-1">
                        <div className="w-12 h-16 relative border border-[#E1E3E5] bg-[#F1F3F5] rounded">
                          {aboutSettings.heritageImage2Url ? <Image src={aboutSettings.heritageImage2Url} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-6" />}
                        </div>
                        <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                          Change
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-heritage2', 'h2')} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                </CustomizerSection>

                {/* 3. About Journey (Milestones) */}
                <CustomizerSection
                  title="Journey Section"
                  visible={aboutSettings.showJourney}
                  onVisibilityToggle={(v) => setAboutSettings(p => ({ ...p, showJourney: v }))}
                  expanded={expandedSection === 'about-journey'}
                  onToggle={() => setExpandedSection(expandedSection === 'about-journey' ? null : 'about-journey')}
                >
                  <div className="space-y-3">
                    {aboutSettings.milestones.map((milestone, index) => (
                      <div key={index} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg relative space-y-1">
                        <div className="flex justify-between items-center">
                          <input type="text" value={milestone.year} onChange={(e) => {
                            const c = [...aboutSettings.milestones]; c[index].year = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                          }} className="font-bold text-secondary text-[11px] border-b border-transparent focus:border-primary focus:outline-none w-16" />
                          <button onClick={() => {
                            const c = aboutSettings.milestones.filter((_, i) => i !== index); setAboutSettings(p => ({ ...p, milestones: c }));
                          }} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <input type="text" value={milestone.title} onChange={(e) => {
                          const c = [...aboutSettings.milestones]; c[index].title = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                        }} placeholder="Milestone Title" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <textarea value={milestone.description} onChange={(e) => {
                          const c = [...aboutSettings.milestones]; c[index].description = e.target.value; setAboutSettings(p => ({ ...p, milestones: c }));
                        }} placeholder="Description..." rows={2} className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded resize-none" />
                      </div>
                    ))}
                    
                    <button onClick={() => {
                      setAboutSettings(p => ({ ...p, milestones: [...p.milestones, { year: '2026', title: 'New milestone', description: 'Description' }] }));
                    }} className="w-full border border-dashed border-[#E1E3E5] py-2 text-center text-[10px] text-primary font-bold rounded-lg hover:bg-primary-container/10 flex items-center justify-center gap-1">
                      <Plus className="w-3.5 h-3.5" /> Add Milestone
                    </button>
                  </div>
                </CustomizerSection>

                {/* 4. About Artisans/Team */}
                <CustomizerSection
                  title="Artisans / Team"
                  visible={aboutSettings.showArtisans}
                  onVisibilityToggle={(v) => setAboutSettings(p => ({ ...p, showArtisans: v }))}
                  expanded={expandedSection === 'about-artisans'}
                  onToggle={() => setExpandedSection(expandedSection === 'about-artisans' ? null : 'about-artisans')}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="font-bold text-on-surface-variant">Section Title</label>
                      <input type="text" value={aboutSettings.artisansTitle} onChange={(e) => setAboutSettings(p => ({ ...p, artisansTitle: e.target.value }))} className="w-full px-2 py-1 border border-[#E1E3E5] rounded mt-1 bg-white" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Section Subtitle</label>
                      <textarea value={aboutSettings.artisansSubtitle} onChange={(e) => setAboutSettings(p => ({ ...p, artisansSubtitle: e.target.value }))} rows={3} className="w-full px-2 py-1 border border-[#E1E3E5] rounded mt-1 bg-white resize-none" />
                    </div>

                    {aboutSettings.artisans.map((artisan, index) => (
                      <div key={artisan._key || index} className="p-3 bg-surface-container-low border border-[#E1E3E5] rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-primary">Member {index + 1}</span>
                          <button onClick={() => {
                            const c = aboutSettings.artisans.filter((_, i) => i !== index); setAboutSettings(p => ({ ...p, artisans: c }));
                          }} className="text-error"><Trash2 className="w-3 h-3" /></button>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="w-10 h-12 relative rounded border border-[#E1E3E5] bg-[#F1F3F5]">
                            {artisan.imageUrl ? <Image src={artisan.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-4 text-on-surface-variant/40" />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Upload Photo
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'about-artisan', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={artisan.name} onChange={(e) => {
                          const c = [...aboutSettings.artisans]; c[index].name = e.target.value; setAboutSettings(p => ({ ...p, artisans: c }));
                        }} placeholder="Name" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <input type="text" value={artisan.role} onChange={(e) => {
                          const c = [...aboutSettings.artisans]; c[index].role = e.target.value; setAboutSettings(p => ({ ...p, artisans: c }));
                        }} placeholder="Role" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                      </div>
                    ))}

                    <div className="pt-2 border-t border-dashed border-[#E1E3E5] flex justify-between items-center">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F1F3F5] rounded border border-[#E1E3E5] text-[10px] font-bold cursor-pointer hover:bg-[#E1E3E5]">
                        <Plus className="w-3.5 h-3.5" /> Upload Portrait
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-artisan', 'new')} className="hidden" />
                      </label>
                      {newArtisan.imageUrl && (
                        <button onClick={() => {
                          setAboutSettings(p => ({ ...p, artisans: [...p.artisans, { ...newArtisan, name: 'Artisan Name', role: 'Role Details', _key: Math.random().toString(36).substring(2, 9) }] }));
                          setNewArtisan({ imageAssetRef: '', imageUrl: '', name: '', role: '' });
                        }} className="text-[10px] font-bold text-primary">Add Member</button>
                      )}
                    </div>
                  </div>
                </CustomizerSection>

                {/* 5. About Atelier Location */}
                <CustomizerSection
                  title="Atelier Section"
                  visible={aboutSettings.showAtelier}
                  onVisibilityToggle={(v) => setAboutSettings(p => ({ ...p, showAtelier: v }))}
                  expanded={expandedSection === 'about-atelier'}
                  onToggle={() => setExpandedSection(expandedSection === 'about-atelier' ? null : 'about-atelier')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Atelier Title</label>
                      <input type="text" value={aboutSettings.atelierTitle} onChange={(e) => setAboutSettings(p => ({ ...p, atelierTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">City/Country</label>
                      <input type="text" value={aboutSettings.atelierCity} onChange={(e) => setAboutSettings(p => ({ ...p, atelierCity: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Full Address</label>
                      <textarea value={aboutSettings.atelierAddress} onChange={(e) => setAboutSettings(p => ({ ...p, atelierAddress: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Atelier Description</label>
                      <textarea value={aboutSettings.atelierDescription} onChange={(e) => setAboutSettings(p => ({ ...p, atelierDescription: e.target.value }))} rows={4} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                  </div>
                </CustomizerSection>
              </>
            )}

            {/* CONTACT PAGE CONTROLS */}
            {currentPage === 'contact' && (
              <>
                {/* 1. Contact Hero */}
                <CustomizerSection
                  title="Hero Section"
                  visible={contactSettings.showHero}
                  onVisibilityToggle={(v) => setContactSettings(p => ({ ...p, showHero: v }))}
                  expanded={expandedSection === 'contact-hero'}
                  onToggle={() => setExpandedSection(expandedSection === 'contact-hero' ? null : 'contact-hero')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Main Title</label>
                      <input type="text" value={contactSettings.heroTitle} onChange={(e) => setContactSettings(p => ({ ...p, heroTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Subtitle</label>
                      <input type="text" value={contactSettings.heroSubtitle} onChange={(e) => setContactSettings(p => ({ ...p, heroSubtitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Hero Description</label>
                      <textarea value={contactSettings.heroDescription} onChange={(e) => setContactSettings(p => ({ ...p, heroDescription: e.target.value }))} rows={3} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Hero image</label>
                      <div className="flex gap-2 items-center mt-1">
                        <div className="w-16 h-10 relative border border-[#E1E3E5] bg-[#F1F3F5] rounded">
                          {contactSettings.heroImageUrl ? <Image src={contactSettings.heroImageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-3 text-on-surface-variant/40" />}
                        </div>
                        <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                          Change
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'contact-hero', 'hero')} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                </CustomizerSection>

                {/* 2. Contact Form */}
                <CustomizerSection
                  title="Contact Form"
                  visible={contactSettings.showForm}
                  onVisibilityToggle={(v) => setContactSettings(p => ({ ...p, showForm: v }))}
                  expanded={expandedSection === 'contact-form'}
                  onToggle={() => setExpandedSection(expandedSection === 'contact-form' ? null : 'contact-form')}
                >
                  <div>
                    <label className="font-bold text-on-surface-variant">Form Title</label>
                    <input type="text" value={contactSettings.formTitle} onChange={(e) => setContactSettings(p => ({ ...p, formTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                  </div>
                </CustomizerSection>

                {/* 3. Services / Contacts */}
                <CustomizerSection
                  title="Client Services Info"
                  visible={contactSettings.showServices}
                  onVisibilityToggle={(v) => setContactSettings(p => ({ ...p, showServices: v }))}
                  expanded={expandedSection === 'contact-services'}
                  onToggle={() => setExpandedSection(expandedSection === 'contact-services' ? null : 'contact-services')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">Services Box Title</label>
                      <input type="text" value={contactSettings.servicesTitle} onChange={(e) => setContactSettings(p => ({ ...p, servicesTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Telephone Inquiry</label>
                      <input type="text" value={contactSettings.phone} onChange={(e) => setContactSettings(p => ({ ...p, phone: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">Email</label>
                      <input type="text" value={contactSettings.email} onChange={(e) => setContactSettings(p => ({ ...p, email: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">WhatsApp Subtitle</label>
                      <input type="text" value={contactSettings.whatsapp} onChange={(e) => setContactSettings(p => ({ ...p, whatsapp: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                  </div>
                </CustomizerSection>

                {/* 4. Outlets Outlets */}
                <CustomizerSection
                  title="Boutiques & Outlets"
                  visible={contactSettings.showOutlets}
                  onVisibilityToggle={(v) => setContactSettings(p => ({ ...p, showOutlets: v }))}
                  expanded={expandedSection === 'contact-outlets'}
                  onToggle={() => setExpandedSection(expandedSection === 'contact-outlets' ? null : 'contact-outlets')}
                >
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
                          <div className="w-10 h-10 relative border border-[#E1E3E5] bg-[#F1F3F5] rounded">
                            {boutique.imageUrl ? <Image src={boutique.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized /> : <ImageIcon className="w-4 h-4 m-auto mt-3 text-on-surface-variant/40" />}
                          </div>
                          <label className="text-[10px] font-bold text-primary cursor-pointer hover:underline">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'contact-boutique', index)} className="hidden" />
                          </label>
                        </div>
                        <input type="text" value={boutique.city} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].city = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Outlet Name" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <textarea value={boutique.address} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].address = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Address" rows={2} className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded resize-none" />
                        <input type="text" value={boutique.phone} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].phone = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Phone" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                        <input type="text" value={boutique.hours} onChange={(e) => {
                          const c = [...contactSettings.boutiques]; c[index].hours = e.target.value; setContactSettings(p => ({ ...p, boutiques: c }));
                        }} placeholder="Hours" className="w-full px-2 py-1 text-[10px] bg-white border border-[#E1E3E5] rounded" />
                      </div>
                    ))}

                    <div className="pt-2 border-t border-dashed border-[#E1E3E5] flex justify-between items-center">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F1F3F5] rounded border border-[#E1E3E5] text-[10px] font-bold cursor-pointer hover:bg-[#E1E3E5]">
                        <Plus className="w-3.5 h-3.5" /> Upload Outlet Image
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-boutique', 'new')} className="hidden" />
                      </label>
                      {newBoutique.imageUrl && (
                        <button onClick={() => {
                          setContactSettings(p => ({ ...p, boutiques: [...p.boutiques, { ...newBoutique, city: 'New Outlet', address: 'Boutique Address', phone: '+92', hours: '11:00 AM - 9:00 PM', _key: Math.random().toString(36).substring(2, 9) }] }));
                          setNewBoutique({ imageAssetRef: '', imageUrl: '', city: '', address: '', phone: '', hours: '' });
                        }} className="text-[10px] font-bold text-primary">Add Outlet</button>
                      )}
                    </div>
                  </div>
                </CustomizerSection>

                {/* 5. Private Consultations */}
                <CustomizerSection
                  title="Private Consultations"
                  visible={contactSettings.showConsultations}
                  onVisibilityToggle={(v) => setContactSettings(p => ({ ...p, showConsultations: v }))}
                  expanded={expandedSection === 'contact-consultations'}
                  onToggle={() => setExpandedSection(expandedSection === 'contact-consultations' ? null : 'contact-consultations')}
                >
                  <div className="space-y-3">
                    <div>
                      <label className="font-bold text-on-surface-variant">CTA Title</label>
                      <input type="text" value={contactSettings.consultationsTitle} onChange={(e) => setContactSettings(p => ({ ...p, consultationsTitle: e.target.value }))} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1" />
                    </div>
                    <div>
                      <label className="font-bold text-on-surface-variant">CTA Description text</label>
                      <textarea value={contactSettings.consultationsDescription} onChange={(e) => setContactSettings(p => ({ ...p, consultationsDescription: e.target.value }))} rows={4} className="w-full px-2.5 py-1.5 border border-[#E1E3E5] rounded bg-white mt-1 resize-none" />
                    </div>
                  </div>
                </CustomizerSection>
              </>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Live Interactive Preview */}
        <div className="flex-1 bg-[#F1F3F5] p-5 md:p-6 overflow-y-auto flex justify-center items-start no-scrollbar">
          
          {/* Simulated Browser Viewport Frame */}
          <div className={`w-full bg-white rounded-xl shadow-lg border border-[#E1E3E5] overflow-hidden flex flex-col min-h-[500px] transition-all duration-300 ${previewDevice === 'mobile' ? 'max-w-[375px]' : 'max-w-4xl'}`}>
            
            {/* Mock browser titlebar */}
            <div className="h-10 bg-white border-b border-[#E1E3E5] px-3 flex items-center gap-2 select-none justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="bg-[#F1F3F5] text-[10px] text-on-surface-variant/75 px-10 py-1.5 rounded-lg border border-[#E1E3E5] truncate max-w-md text-center font-mono">
                {`https://yourstore.com/${currentPage === 'home' ? '' : currentPage}`}
              </div>
              <div className="w-10" />
            </div>

            {/* Simulated website viewport */}
            <div className="flex-grow overflow-y-auto max-h-[600px] bg-white no-scrollbar select-none">
              
              {/* HOME PAGE PREVIEW MOCK */}
              {currentPage === 'home' && (
                <div className="font-body-md text-xs">
                  {/* Hero carousel */}
                  <div className="relative aspect-[2/1] w-full bg-[#f6f4ef] overflow-hidden flex items-center justify-center border-b border-[#E1E3E5]">
                    {homeBanners.length > 0 && homeBanners[0].imageUrl ? (
                      <>
                        <Image src={homeBanners[0].imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        <div className="absolute inset-0 bg-black/35 flex flex-col justify-center px-8 text-white">
                          <span className="text-[10px] tracking-wider uppercase">{homeBanners[0].tag}</span>
                          <h2 className="text-xl font-bold font-serif leading-tight mt-1">{homeBanners[0].title}</h2>
                          <p className="text-[9px] mt-1 opacity-90 max-w-xs">{homeBanners[0].description}</p>
                        </div>
                      </>
                    ) : (
                      <div className="text-on-surface-variant/40 flex flex-col items-center"><ImageIcon className="w-8 h-8 mb-1" /><span>Hero Slideshow Mock</span></div>
                    )}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {(homeBanners.length > 0 ? homeBanners : [1, 2]).map((_, i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`} />
                      ))}
                    </div>
                  </div>

                  {/* Best collections */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-sm text-black">Best Collections</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {(homeBest.length > 0 ? homeBest : DEFAULT_BEST_CATEGORIES).slice(0, 4).map((item, i) => (
                        <div key={i} className="aspect-[0.8] relative bg-surface-container rounded-lg overflow-hidden border border-[#E1E3E5]">
                          {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          <div className="absolute inset-0 bg-black/40 flex items-end p-2.5 text-white">
                            <span className="font-bold text-[10px]">{item.title || 'Category'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Categories */}
                  <div className="p-4 space-y-3 border-t border-[#E1E3E5]/50">
                    <h3 className="font-bold text-sm text-black">Popular Categories</h3>
                    <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                      {(homePopular.length > 0 ? homePopular : DEFAULT_POPULAR_CATEGORIES).map((item, i) => (
                        <div key={i} className="flex flex-col items-center shrink-0">
                          <div className="w-12 h-12 rounded-full relative overflow-hidden bg-surface-container border border-secondary/20">
                            {item.imageUrl && <Image src={item.imageUrl} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                          <span className="text-[9px] font-bold mt-1.5 uppercase tracking-wider text-primary">{item.name || 'Category'}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Showcase sections */}
                  {(homeSections.length > 0 ? homeSections : DEFAULT_PRODUCT_SECTIONS).map((sec, i) => (
                    <div key={i} className="p-4 border-t border-[#E1E3E5]/50 space-y-3">
                      <div>
                        <h3 className="font-bold text-sm text-black">{sec.title}</h3>
                        <p className="text-[9px] text-on-surface-variant/80 tracking-widest uppercase">Featured Styles</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[1, 2].map((_, j) => (
                          <div key={j} className="bg-surface-container-low border border-[#E1E3E5] rounded-lg p-2 flex flex-col gap-2">
                            <div className="aspect-[3/4] bg-surface-container-high relative rounded overflow-hidden">
                              <div className="absolute inset-0 bg-black/5 flex items-center justify-center text-on-surface-variant/20 text-lg">👕</div>
                            </div>
                            <div className="space-y-0.5">
                              <div className="font-bold text-[10px] text-black">Sample Dress Product</div>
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

              {/* ABOUT PAGE PREVIEW MOCK */}
              {currentPage === 'about' && (
                <div className="font-body-md text-xs">
                  {/* Hero banner */}
                  {showHero && (
                    <div className="relative h-64 w-full bg-black overflow-hidden flex items-center px-6">
                      <Image src={heroImage} alt="" fill style={{ objectFit: 'cover' }} className="opacity-60" unoptimized />
                      <div className="relative z-10 text-white max-w-sm">
                        <span className="text-[9px] uppercase text-secondary tracking-widest block mb-2">{heroSubtitle}</span>
                        <h2 className="text-xl font-bold font-serif leading-tight whitespace-pre-line">{heroTitle}</h2>
                      </div>
                    </div>
                  )}

                  {/* Heritage */}
                  {showHeritage && (
                    <div className="p-6 bg-white space-y-4">
                      <h3 className="font-bold text-base text-black border-b border-[#E1E3E5] pb-2">{heritageTitle}</h3>
                      <p className="text-on-surface-variant text-[11px] leading-relaxed whitespace-pre-line">{heritageText}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="aspect-[3/4] relative bg-surface-container rounded overflow-hidden">
                          <Image src={heritageImage1} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        </div>
                        <div className="aspect-[3/4] relative bg-surface-container rounded overflow-hidden">
                          <Image src={heritageImage2} alt="" fill style={{ objectFit: 'cover' }} unoptimized />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Journey */}
                  {showJourney && (
                    <div className="p-6 bg-surface-container-lowest space-y-6">
                      <h3 className="font-bold text-base text-black text-center">The Journey</h3>
                      <div className="space-y-4 max-w-md mx-auto">
                        {milestones.map((milestone, idx) => (
                          <div key={idx} className="flex gap-4">
                            <span className="font-bold text-secondary text-sm">{milestone.year}</span>
                            <div>
                              <h4 className="font-bold text-[11px] text-black">{milestone.title}</h4>
                              <p className="text-on-surface-variant text-[10px] mt-0.5">{milestone.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Artisans */}
                  {showArtisans && (
                    <div className="p-6 bg-white space-y-6">
                      <div className="space-y-1">
                        <h3 className="font-bold text-base text-black leading-tight whitespace-pre-line">{artisansTitle}</h3>
                        <p className="text-[10px] text-on-surface-variant/80">{artisansSubtitle}</p>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {artisans.slice(0, 3).map((artisan, idx) => (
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

                  {/* Atelier */}
                  {showAtelier && (
                    <div className="p-8 bg-primary text-on-primary text-center">
                      <h3 className="font-bold text-base">{atelierTitle}</h3>
                      <div className="w-12 h-px bg-secondary mx-auto my-3" />
                      <div className="bg-white/5 border border-white/10 rounded p-4 max-w-sm mx-auto">
                        <h4 className="font-bold text-secondary-fixed text-xs mb-2">{atelierCity}</h4>
                        <p className="text-[10px] opacity-80 leading-relaxed whitespace-pre-line">{atelierAddress}</p>
                        <p className="text-[10px] opacity-90 mt-2">{atelierDescription}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* CONTACT PAGE PREVIEW MOCK */}
              {currentPage === 'contact' && (
                <div className="font-body-md text-xs">
                  {/* Hero banner */}
                  {showHero && (
                    <div className="relative h-48 w-full bg-black overflow-hidden flex items-center justify-center text-center px-6">
                      <Image src={heroImage} alt="" fill style={{ objectFit: 'cover' }} className="opacity-60" unoptimized />
                      <div className="relative z-10 text-white max-w-md">
                        <span className="text-[9px] uppercase tracking-widest text-white/90 block mb-2">{heroSubtitle}</span>
                        <h2 className="text-xl font-bold font-serif leading-tight">{heroTitle}</h2>
                        <p className="text-[9px] mt-1 opacity-80 max-w-xs mx-auto">{heroDescription}</p>
                      </div>
                    </div>
                  )}

                  {/* Contact form and client services */}
                  <div className="p-6 bg-white grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* form */}
                    {showForm && (
                      <div className="p-4 border border-secondary/10 rounded space-y-4">
                        <h3 className="font-bold text-sm text-black">{formTitle}</h3>
                        <div className="space-y-3">
                          <input type="text" placeholder="Full Name" className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[10px]" disabled />
                          <input type="email" placeholder="Email Address" className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[10px]" disabled />
                          <textarea placeholder="Your Inquiry..." rows={3} className="w-full bg-[#F8F9FA] border border-[#E1E3E5] px-2 py-1.5 rounded text-[10px] resize-none" disabled />
                          <button className="bg-black text-white px-6 py-1.5 text-[9px] uppercase tracking-wider">Send</button>
                        </div>
                      </div>
                    )}

                    {/* services */}
                    {showServices && (
                      <div className="bg-secondary-container/10 p-4 border border-secondary/10 rounded space-y-4">
                        <h3 className="font-bold text-sm text-black">{servicesTitle}</h3>
                        <div className="space-y-3 text-[10px]">
                          <div className="flex gap-2"><Phone className="w-4 h-4 text-black" /><div><span className="font-bold block">Call Us</span><span className="text-on-surface-variant">{phoneVal}</span></div></div>
                          <div className="flex gap-2"><Mail className="w-4 h-4 text-black" /><div><span className="font-bold block">Email Us</span><span className="text-on-surface-variant">{emailVal}</span></div></div>
                          <div className="flex gap-2"><MessageCircle className="w-4 h-4 text-black" /><div><span className="font-bold block">WhatsApp</span><span className="text-on-surface-variant">{whatsappVal}</span></div></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Outlets */}
                  {showOutlets && (
                    <div className="p-6 bg-white border-t border-[#E1E3E5]/50 space-y-4">
                      <h3 className="font-bold text-sm text-black border-b border-[#E1E3E5] pb-2">{outletsTitle}</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {boutiques.slice(0, 2).map((outlet, idx) => (
                          <div key={idx} className="p-2 border border-[#E1E3E5] rounded-lg space-y-2">
                            <div className="aspect-[4/3] bg-surface-container relative rounded overflow-hidden">
                              {outlet.image && <Image src={outlet.image} alt="" fill style={{ objectFit: 'cover' }} unoptimized />}
                            </div>
                            <div className="space-y-1 text-[9px]">
                              <div className="font-bold text-[10px] text-black">{outlet.city}</div>
                              <div className="text-on-surface-variant leading-relaxed line-clamp-2">{outlet.address}</div>
                              {outlet.phone && <div className="font-semibold text-black">Tel: {outlet.phone}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Consultations */}
                  {showConsultations && (
                    <div className="p-8 bg-surface-container-lowest text-center border-t border-[#E1E3E5]/50">
                      <Star className="text-secondary mx-auto w-6 h-6 mb-3" fill="currentColor" />
                      <h3 className="font-bold text-xs text-black">{consultationsTitle}</h3>
                      <p className="text-on-surface-variant text-[10px] max-w-sm mx-auto mt-2 leading-relaxed">{consultationsDescription}</p>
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

// Subcomponent for customizer section headers/accordions
const CustomizerSection = ({ title, visible, onVisibilityToggle, children, expanded, onToggle }) => {
  return (
    <div className="flex flex-col bg-white">
      <div className="h-11 px-4 flex items-center justify-between hover:bg-[#F9FAFB] cursor-pointer transition-colors" onClick={onToggle}>
        <div className="flex items-center gap-2 select-none">
          <span className="font-semibold text-xs text-on-surface">{title}</span>
        </div>
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {onVisibilityToggle && (
            <button 
              onClick={() => onVisibilityToggle(!visible)}
              className="p-1 text-on-surface-variant hover:text-primary rounded cursor-pointer"
            >
              {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-error" />}
            </button>
          )}
          <button onClick={onToggle} className="p-1 text-on-surface-variant/60 rounded cursor-pointer">
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="p-4 bg-[#FCFDFD] border-t border-[#E1E3E5] space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};

export default PagesSettingsPage;
