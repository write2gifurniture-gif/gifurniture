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
  ChevronRight,
  Sparkles,
  Link2,
  Tag,
  Type,
  FileText,
  AlertCircle,
  Eye,
  Sliders,
  Grid,
  Heart
} from 'lucide-react';
import Button from '../../../../_components/Admin/Button';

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
  { name: 'Stiched', link: '/stitched', imageUrl: '/stiched-collection.JPG', imageAssetRef: '' },
  { name: 'Silk', link: '/silk', imageUrl: '/2pc-collection.JPG', imageAssetRef: '' },
  { name: 'Organza', link: '/organza', imageUrl: '/3pc-collection.JPG', imageAssetRef: '' }
];

const DEFAULT_PRODUCT_SECTIONS = [
  { title: 'New Arrivals', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: 'Chiffon', collectionSlug: 'chiffon', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: 'Lawn', collectionSlug: 'lawn', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: 'Hands Bag', collectionSlug: 'hands-bag', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: 'Stiched', collectionSlug: 'stiched', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: '2PC', collectionSlug: '2pc', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } },
  { title: '3PC', collectionSlug: '3pc', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } }
];

const PagesSettingsPage = () => {
  const [selectedPage, setSelectedPage] = useState(null); // null | 'home' | 'about' | 'contact'
  const [activeTab, setActiveTab] = useState('hero'); // 'hero' | 'best' | 'popular' | 'sections'

  const [banners, setBanners] = useState([]);
  const [bestCategories, setBestCategories] = useState([]);
  const [popularCategories, setPopularCategories] = useState([]);
  const [productSections, setProductSections] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [uploadingIndex, setUploadingIndex] = useState(null); // index of asset uploading, or 'new'
  const [generalError, setGeneralError] = useState('');
  
  const fileInputRefs = useRef([]);
  const newFileInputRef = useRef(null);

  // Forms for adding new items
  const [newBanner, setNewBanner] = useState({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
  const [newBestCategory, setNewBestCategory] = useState({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals', alt: '' });
  const [newPopularCategory, setNewPopularCategory] = useState({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals', alt: '' });
  const [newProductSection, setNewProductSection] = useState({ title: '', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } });

  // Load settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/settings/general', { credentials: 'include' });
        const result = await res.json();
        if (result.success && result.settings) {
          const s = result.settings;
          
          setBanners((s.heroBanners || []).map(b => ({
            _key: b._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: b.image?.asset?._ref || '',
            imageUrl: b.imageUrl || '',
            href: b.href || '',
            tag: b.tag || '',
            title: b.title || '',
            description: b.description || '',
            alt: b.image?.alt || ''
          })));

          setBestCategories(((s.homepageBestCategories && s.homepageBestCategories.length > 0) ? s.homepageBestCategories : DEFAULT_BEST_CATEGORIES).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            title: item.title || '',
            href: item.href || '',
            alt: item.image?.alt || item.alt || ''
          })));

          setPopularCategories(((s.homepagePopularCategories && s.homepagePopularCategories.length > 0) ? s.homepagePopularCategories : DEFAULT_POPULAR_CATEGORIES).map(item => ({
            _key: item._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: item.image?.asset?._ref || item.imageAssetRef || '',
            imageUrl: item.imageUrl || '',
            name: item.name || '',
            link: item.link || '',
            alt: item.image?.alt || item.alt || ''
          })));

          setProductSections(((s.homepageProductsSections && s.homepageProductsSections.length > 0) ? s.homepageProductsSections : DEFAULT_PRODUCT_SECTIONS).map(sec => ({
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
        } else {
          setGeneralError('Failed to load page settings data');
        }
      } catch (error) {
        console.error('Error loading page settings:', error);
        setGeneralError('An error occurred while loading settings');
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleUploadImage = async (e, type, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be under 5MB');
      return;
    }

    setUploadingIndex(`${type}-${index}`);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd, credentials: 'include' });
      const data = await res.json();
      
      if (data.success) {
        if (type === 'new-banner') {
          setNewBanner(prev => ({ ...prev, imageAssetRef: data.public_id, imageUrl: data.url }));
        } else if (type === 'new-best') {
          setNewBestCategory(prev => ({ ...prev, imageAssetRef: data.public_id, imageUrl: data.url }));
        } else if (type === 'new-popular') {
          setNewPopularCategory(prev => ({ ...prev, imageAssetRef: data.public_id, imageUrl: data.url }));
        } else if (type === 'banner') {
          setBanners(prev => {
            const copy = [...prev];
            copy[index] = { ...copy[index], imageAssetRef: data.public_id, imageUrl: data.url };
            return copy;
          });
        } else if (type === 'best') {
          setBestCategories(prev => {
            const copy = [...prev];
            copy[index] = { ...copy[index], imageAssetRef: data.public_id, imageUrl: data.url };
            return copy;
          });
        } else if (type === 'popular') {
          setPopularCategories(prev => {
            const copy = [...prev];
            copy[index] = { ...copy[index], imageAssetRef: data.public_id, imageUrl: data.url };
            return copy;
          });
        }
      } else {
        alert('Upload failed: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload error occurred');
    } finally {
      setUploadingIndex(null);
      if (newFileInputRef.current) newFileInputRef.current.value = '';
    }
  };

  const handleItemChange = (listType, index, field, value) => {
    const setters = {
      banners: setBanners,
      best: setBestCategories,
      popular: setPopularCategories,
      sections: setProductSections
    };

    setters[listType](prev => {
      const copy = [...prev];
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        copy[index] = {
          ...copy[index],
          [parent]: {
            ...copy[index][parent],
            [child]: value
          }
        };
      } else {
        copy[index] = {
          ...copy[index],
          [field]: value
        };
      }
      return copy;
    });
  };

  const handleMove = (listType, index, direction) => {
    const states = {
      banners: [banners, setBanners],
      best: [bestCategories, setBestCategories],
      popular: [popularCategories, setPopularCategories],
      sections: [productSections, setProductSections]
    };

    const [list, setList] = states[listType];
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === list.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    setList(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  };

  const handleDelete = (listType, index) => {
    const states = {
      banners: setBanners,
      best: setBestCategories,
      popular: setPopularCategories,
      sections: setProductSections
    };
    if (confirm('Are you sure you want to remove this item?')) {
      states[listType](prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('saving');

    const updateBody = {
      heroBanners: banners.map(b => ({
        _type: 'heroBanner',
        _key: b._key,
        image: b.imageAssetRef ? {
          _type: 'image',
          asset: { _type: 'reference', _ref: b.imageAssetRef },
          alt: b.alt || ''
        } : undefined,
        href: b.href,
        tag: b.tag || '',
        title: b.title || '',
        description: b.description || ''
      })).filter(b => b.image !== undefined || b.href),

      homepageBestCategories: bestCategories.map(b => ({
        _type: 'bestCategory',
        _key: b._key,
        title: b.title || '',
        image: b.imageAssetRef ? {
          _type: 'image',
          asset: { _type: 'reference', _ref: b.imageAssetRef },
          alt: b.alt || ''
        } : undefined,
        href: b.href
      })),

      homepagePopularCategories: popularCategories.map(b => ({
        _type: 'popularCategory',
        _key: b._key,
        name: b.name || '',
        image: b.imageAssetRef ? {
          _type: 'image',
          asset: { _type: 'reference', _ref: b.imageAssetRef },
          alt: b.alt || ''
        } : undefined,
        link: b.link
      })),

      homepageProductsSections: productSections.map(s => ({
        _type: 'homepageProductsSection',
        _key: s._key,
        title: s.title || '',
        collectionSlug: s.collectionSlug || '',
        maxProducts: Number(s.maxProducts || 8),
        showMoreButton: s.showMoreButton ?? true,
        gridColumns: {
          _type: 'object',
          desktop: Number(s.gridColumns?.desktop || 4),
          tablet: Number(s.gridColumns?.tablet || 3),
          mobile: Number(s.gridColumns?.mobile || 2)
        }
      }))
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
        alert('Failed to save settings: ' + result.error);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setSaveStatus('error');
      alert('An error occurred during save');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E1E3E5] pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-on-surface flex items-center gap-2">
            <Layers className="w-8 h-8 text-primary" />
            Page Settings
          </h1>
          <p className="text-on-surface-variant mt-1 text-sm md:text-base">
            Customize the structure, layouts, and interactive media of storefront pages.
          </p>
        </div>
        {selectedPage === 'home' && (
          <div className="flex items-center gap-2">
            <Button
              variant="outlined"
              onClick={() => setSelectedPage(null)}
              disabled={isSaving}
            >
              Back to Pages List
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saveStatus === 'saved' ? 'Saved!' : 'Save Changes'}
            </Button>
          </div>
        )}
      </div>

      {generalError && (
        <div className="flex items-center gap-3 p-4 bg-error-container text-on-error-container rounded-lg">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-semibold">{generalError}</p>
        </div>
      )}

      {/* Pages List View */}
      {!selectedPage && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => setSelectedPage('home')}
            className="group cursor-pointer bg-white border border-[#E1E3E5] rounded-xl p-5 hover:border-primary hover:shadow-[0px_4px_12px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col justify-between min-h-[160px]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary-container/10 text-primary">
                  Active
                </span>
                <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
              </div>
              <h3 className="text-lg font-bold text-on-surface mt-3 group-hover:text-primary transition-colors">
                Home Page
              </h3>
              <p className="text-on-surface-variant text-sm mt-1">
                Manage hero slideshow banners, category cards, and showcase products section layouts.
              </p>
            </div>
            <div className="text-xs text-primary font-semibold mt-4">
              Click to edit layout
            </div>
          </div>

          <div className="bg-surface-container-low border border-[#E1E3E5]/60 rounded-xl p-5 opacity-75 relative min-h-[160px] flex flex-col justify-between select-none">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-outline-variant/30 text-on-surface-variant">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-lg font-bold text-on-surface/60 mt-3">
                About Page
              </h3>
              <p className="text-on-surface-variant/60 text-sm mt-1">
                Customize history, founding details, core team members, and brand values.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-low border border-[#E1E3E5]/60 rounded-xl p-5 opacity-75 relative min-h-[160px] flex flex-col justify-between select-none">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-outline-variant/30 text-on-surface-variant">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-lg font-bold text-on-surface/60 mt-3">
                Contact Page
              </h3>
              <p className="text-on-surface-variant/60 text-sm mt-1">
                Setup map integrations, physical branch addresses, and email contact forms.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Home Page Editor View */}
      {selectedPage === 'home' && (
        <div className="space-y-6">
          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-[#E1E3E5] overflow-x-auto no-scrollbar gap-4">
            <button
              onClick={() => setActiveTab('hero')}
              className={`pb-3 font-semibold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'hero' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Hero Banners
            </button>
            <button
              onClick={() => setActiveTab('best')}
              className={`pb-3 font-semibold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'best' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Best Collections
            </button>
            <button
              onClick={() => setActiveTab('popular')}
              className={`pb-3 font-semibold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'popular' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Popular Categories
            </button>
            <button
              onClick={() => setActiveTab('sections')}
              className={`pb-3 font-semibold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'sections' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Showcase Sections
            </button>
          </div>

          {/* TAB 1: Hero Banners Carousel */}
          {activeTab === 'hero' && (
            <div className="bg-white border border-[#E1E3E5] rounded-xl p-5 md:p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E1E3E5] pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-on-surface">Hero Carousel Slideshow</h2>
                </div>
              </div>

              <div className="space-y-6">
                {banners.map((banner, index) => (
                  <div key={banner._key || index} className="flex flex-col lg:flex-row gap-5 p-4 bg-surface-container-lowest border border-[#E1E3E5] rounded-xl hover:shadow-[0px_2px_8px_rgba(0,0,0,0.02)] transition-shadow relative group">
                    <div className="flex lg:flex-col justify-between lg:justify-center items-center gap-2 lg:border-r border-[#E1E3E5] lg:pr-4">
                      <button onClick={() => handleMove('banners', index, 'up')} disabled={index === 0} className="p-1.5 rounded-lg border border-[#E1E3E5] hover:bg-surface-container-high disabled:opacity-30"><ArrowUp className="w-4 h-4" /></button>
                      <span className="text-sm font-bold text-primary bg-primary-container/10 w-7 h-7 flex items-center justify-center rounded-full">{index + 1}</span>
                      <button onClick={() => handleMove('banners', index, 'down')} disabled={index === banners.length - 1} className="p-1.5 rounded-lg border border-[#E1E3E5] hover:bg-surface-container-high disabled:opacity-30"><ArrowDown className="w-4 h-4" /></button>
                    </div>

                    <div className="relative w-full lg:w-72 aspect-[2/1] rounded-lg overflow-hidden bg-surface-container-low border border-[#E1E3E5] flex-shrink-0 flex items-center justify-center group-hover:border-primary/50">
                      {banner.imageUrl ? (
                        <>
                          <Image src={banner.imageUrl} alt={banner.alt || `Banner ${index + 1}`} fill style={{ objectFit: 'cover' }} unoptimized />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <label className="px-3 py-1.5 text-xs bg-white text-black font-semibold rounded-lg shadow hover:bg-white/90 cursor-pointer">
                              Replace Image
                              <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'banner', index)} className="hidden" />
                            </label>
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 p-3 text-center">
                          <ImageIcon className="w-8 h-8 text-on-surface-variant/40" />
                          <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                            Upload Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'banner', index)} className="hidden" />
                          </label>
                        </div>
                      )}
                      {uploadingIndex === `banner-${index}` && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span className="text-xs font-semibold">Uploading...</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">Target Link</label>
                          <input type="text" value={banner.href} onChange={(e) => handleItemChange('banners', index, 'href', e.target.value)} placeholder="/collection/new-arrivals" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">Tag Text</label>
                          <input type="text" value={banner.tag} onChange={(e) => handleItemChange('banners', index, 'tag', e.target.value)} placeholder="SUMMER SALE" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">Heading Title</label>
                          <input type="text" value={banner.title} onChange={(e) => handleItemChange('banners', index, 'title', e.target.value)} placeholder="New Season Unstitched" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">Description Subtitle</label>
                          <textarea value={banner.description} onChange={(e) => handleItemChange('banners', index, 'description', e.target.value)} placeholder="Explore luxury Eastern designs." rows={2} className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary resize-none" />
                        </div>
                      </div>
                    </div>

                    <button onClick={() => handleDelete('banners', index)} className="absolute top-3 right-3 p-1.5 rounded-lg border border-transparent text-on-surface-variant hover:text-error hover:bg-error-container/10 opacity-0 group-hover:opacity-100"><Trash2 className="w-4.5 h-4.5" /></button>
                  </div>
                ))}
              </div>

              {/* Add New Banner Slide */}
              <div className="bg-surface-container-lowest border border-[#E1E3E5] rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-on-surface flex items-center gap-2 text-sm uppercase tracking-wide text-on-surface-variant/90"><Plus className="w-4 h-4 text-primary" />Add New Banner Slide</h3>
                <div className="flex flex-col lg:flex-row gap-5">
                  <div className="relative w-full lg:w-72 aspect-[2/1] rounded-lg overflow-hidden bg-surface-container-low border border-dashed border-[#E1E3E5] flex-shrink-0 flex items-center justify-center p-3 text-center">
                    {newBanner.imageUrl ? (
                      <>
                        <Image src={newBanner.imageUrl} alt="New Banner Preview" fill style={{ objectFit: 'cover' }} unoptimized />
                        <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                          <label className="px-3 py-1.5 text-xs bg-white text-black font-semibold rounded-lg shadow hover:bg-white/95 cursor-pointer">
                            Change Image
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-banner', 'new')} className="hidden" />
                          </label>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center">
                        <ImageIcon className="w-8 h-8 text-on-surface-variant/40 mb-1" />
                        <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                          Upload Slide Image
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-banner', 'new')} className="hidden" />
                        </label>
                      </div>
                    )}
                    {uploadingIndex === 'new-banner-new' && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-xs font-semibold">Uploading...</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Target Link</label>
                        <input type="text" value={newBanner.href} onChange={(e) => setNewBanner(prev => ({ ...prev, href: e.target.value }))} placeholder="/collection/new-arrivals" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Tag Text</label>
                        <input type="text" value={newBanner.tag} onChange={(e) => setNewBanner(prev => ({ ...prev, tag: e.target.value }))} placeholder="NEW COLLECTION" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Heading Title</label>
                        <input type="text" value={newBanner.title} onChange={(e) => setNewBanner(prev => ({ ...prev, title: e.target.value }))} placeholder="Minimalist Eastern Wear" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Description Subtitle</label>
                        <textarea value={newBanner.description} onChange={(e) => setNewBanner(prev => ({ ...prev, description: e.target.value }))} placeholder="Premium embroidered fabrics." rows={2} className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary resize-none" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-2 border-t border-[#E1E3E5]/60">
                  <Button onClick={() => {
                    if (!newBanner.imageUrl) { alert('Please upload an image first'); return; }
                    setBanners(prev => [...prev, { ...newBanner, _key: Math.random().toString(36).substring(2, 9) }]);
                    setNewBanner({ imageAssetRef: '', imageUrl: '', href: '/collection/new-arrivals', tag: '', title: '', description: '', alt: '' });
                  }} variant="filled" className="flex items-center gap-2"><Plus className="w-4 h-4" />Add to Slideshow</Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Best Collections */}
          {activeTab === 'best' && (
            <div className="bg-white border border-[#E1E3E5] rounded-xl p-5 md:p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E1E3E5] pb-4">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-on-surface">Best Collections (Editorial Grid)</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bestCategories.map((item, index) => (
                  <div key={item._key || index} className="flex gap-4 p-4 bg-surface-container-lowest border border-[#E1E3E5] rounded-xl hover:shadow-[0px_2px_8px_rgba(0,0,0,0.02)] transition-shadow relative group">
                    <div className="relative w-24 h-32 rounded-lg overflow-hidden bg-surface-container-low border border-[#E1E3E5] flex-shrink-0 flex items-center justify-center">
                      {item.imageUrl ? (
                        <>
                          <Image src={item.imageUrl} alt={item.title || `Category ${index + 1}`} fill style={{ objectFit: 'cover' }} unoptimized />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <label className="text-[10px] bg-white text-black px-1.5 py-1 font-semibold rounded cursor-pointer">
                              Edit
                              <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'best', index)} className="hidden" />
                            </label>
                          </div>
                        </>
                      ) : (
                        <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                          Upload
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'best', index)} className="hidden" />
                        </label>
                      )}
                      {uploadingIndex === `best-${index}` && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white"><Loader2 className="w-4 h-4 animate-spin" /></div>
                      )}
                    </div>

                    <div className="flex-1 space-y-2">
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Title</label>
                        <input type="text" value={item.title} onChange={(e) => handleItemChange('best', index, 'title', e.target.value)} className="w-full bg-white border border-[#E1E3E5] px-2 py-1 text-sm rounded-lg" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1">Link</label>
                        <input type="text" value={item.href} onChange={(e) => handleItemChange('best', index, 'href', e.target.value)} className="w-full bg-white border border-[#E1E3E5] px-2 py-1 text-sm rounded-lg font-mono text-xs" />
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button onClick={() => handleMove('best', index, 'up')} disabled={index === 0} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleMove('best', index, 'down')} disabled={index === bestCategories.length - 1} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDelete('best', index)} className="p-1 text-error hover:bg-error-container/10 rounded ml-auto"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Best Category Card */}
              <div className="bg-surface-container-lowest border border-[#E1E3E5] rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-on-surface flex items-center gap-2 text-sm uppercase tracking-wide text-on-surface-variant/90"><Plus className="w-4 h-4 text-primary" />Add Best Collection Card</h3>
                <div className="flex gap-4">
                  <div className="relative w-24 h-32 rounded-lg overflow-hidden bg-surface-container-low border border-dashed border-[#E1E3E5] flex-shrink-0 flex items-center justify-center">
                    {newBestCategory.imageUrl ? (
                      <>
                        <Image src={newBestCategory.imageUrl} alt="Preview" fill style={{ objectFit: 'cover' }} unoptimized />
                        <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                          <label className="text-[10px] bg-white text-black px-1.5 py-1 font-semibold rounded cursor-pointer">
                            Change
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-best', 'new')} className="hidden" />
                          </label>
                        </div>
                      </>
                    ) : (
                      <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                        Upload Image
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-best', 'new')} className="hidden" />
                      </label>
                    )}
                    {uploadingIndex === 'new-best-new' && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white"><Loader2 className="w-4 h-4 animate-spin" /></div>
                    )}
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-1">Title</label>
                      <input type="text" value={newBestCategory.title} onChange={(e) => setNewBestCategory(prev => ({ ...prev, title: e.target.value }))} placeholder="Silk Wear" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-1">Redirect Link</label>
                      <input type="text" value={newBestCategory.href} onChange={(e) => setNewBestCategory(prev => ({ ...prev, href: e.target.value }))} placeholder="/collection/silk" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg font-mono text-xs" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-2 border-t border-[#E1E3E5]/60">
                  <Button onClick={() => {
                    if (!newBestCategory.imageUrl) { alert('Please upload an image first'); return; }
                    setBestCategories(prev => [...prev, { ...newBestCategory, _key: Math.random().toString(36).substring(2, 9) }]);
                    setNewBestCategory({ imageAssetRef: '', imageUrl: '', title: '', href: '/collection/new-arrivals', alt: '' });
                  }} variant="filled" className="flex items-center gap-2"><Plus className="w-4 h-4" />Add Collection Card</Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Popular Categories */}
          {activeTab === 'popular' && (
            <div className="bg-white border border-[#E1E3E5] rounded-xl p-5 md:p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E1E3E5] pb-4">
                <div className="flex items-center gap-2">
                  <Grid className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-on-surface">Popular Categories Slider</h2>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {popularCategories.map((item, index) => (
                  <div key={item._key || index} className="flex flex-col items-center p-4 bg-surface-container-lowest border border-[#E1E3E5] rounded-xl hover:shadow-[0px_2px_8px_rgba(0,0,0,0.02)] transition-all relative group">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden bg-surface-container-low border border-[#E1E3E5] flex-shrink-0 flex items-center justify-center">
                      {item.imageUrl ? (
                        <>
                          <Image src={item.imageUrl} alt={item.name || `Category ${index + 1}`} fill style={{ objectFit: 'cover' }} unoptimized />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <label className="text-[9px] bg-white text-black px-1 py-0.5 font-semibold rounded cursor-pointer">
                              Change
                              <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'popular', index)} className="hidden" />
                            </label>
                          </div>
                        </>
                      ) : (
                        <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                          Upload
                          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'popular', index)} className="hidden" />
                        </label>
                      )}
                      {uploadingIndex === `popular-${index}` && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white"><Loader2 className="w-4 h-4 animate-spin" /></div>
                      )}
                    </div>

                    <div className="w-full mt-3 space-y-2">
                      <input type="text" value={item.name} onChange={(e) => handleItemChange('popular', index, 'name', e.target.value)} placeholder="Category Name" className="w-full bg-white border border-[#E1E3E5] px-2 py-1 text-xs rounded text-center font-bold" />
                      <input type="text" value={item.link} onChange={(e) => handleItemChange('popular', index, 'link', e.target.value)} placeholder="Link path" className="w-full bg-white border border-[#E1E3E5] px-2 py-0.5 text-[10px] rounded text-center font-mono" />
                    </div>

                    <div className="flex items-center gap-1.5 mt-2">
                      <button onClick={() => handleMove('popular', index, 'up')} disabled={index === 0} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowUp className="w-3 h-3" /></button>
                      <button onClick={() => handleMove('popular', index, 'down')} disabled={index === popularCategories.length - 1} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowDown className="w-3 h-3" /></button>
                      <button onClick={() => handleDelete('popular', index)} className="p-1 text-error hover:bg-error-container/10 rounded"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Popular Category Card */}
              <div className="bg-surface-container-lowest border border-[#E1E3E5] rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-on-surface flex items-center gap-2 text-sm uppercase tracking-wide text-on-surface-variant/90"><Plus className="w-4 h-4 text-primary" />Add Popular Category Circle Card</h3>
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden bg-surface-container-low border border-dashed border-[#E1E3E5] flex-shrink-0 flex items-center justify-center">
                    {newPopularCategory.imageUrl ? (
                      <>
                        <Image src={newPopularCategory.imageUrl} alt="Preview" fill style={{ objectFit: 'cover' }} unoptimized />
                        <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                          <label className="text-[10px] bg-white text-black px-1 py-0.5 rounded cursor-pointer">
                            Change
                            <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-popular', 'new')} className="hidden" />
                          </label>
                        </div>
                      </>
                    ) : (
                      <label className="text-xs text-primary font-bold hover:underline cursor-pointer">
                        Upload
                        <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'new-popular', 'new')} className="hidden" />
                      </label>
                    )}
                    {uploadingIndex === 'new-popular-new' && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white"><Loader2 className="w-4 h-4 animate-spin" /></div>
                    )}
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-1">Name</label>
                      <input type="text" value={newPopularCategory.name} onChange={(e) => setNewPopularCategory(prev => ({ ...prev, name: e.target.value }))} placeholder="Lawn" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-1">Redirect Link</label>
                      <input type="text" value={newPopularCategory.link} onChange={(e) => setNewPopularCategory(prev => ({ ...prev, link: e.target.value }))} placeholder="/collection/lawn" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg font-mono text-xs" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-2 border-t border-[#E1E3E5]/60">
                  <Button onClick={() => {
                    if (!newPopularCategory.imageUrl) { alert('Please upload an image first'); return; }
                    setPopularCategories(prev => [...prev, { ...newPopularCategory, _key: Math.random().toString(36).substring(2, 9) }]);
                    setNewPopularCategory({ imageAssetRef: '', imageUrl: '', name: '', link: '/collection/new-arrivals', alt: '' });
                  }} variant="filled" className="flex items-center gap-2"><Plus className="w-4 h-4" />Add Popular Card</Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Showcase Sections */}
          {activeTab === 'sections' && (
            <div className="bg-white border border-[#E1E3E5] rounded-xl p-5 md:p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E1E3E5] pb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-on-surface">Product Showcase Sections Layout</h2>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">{productSections.length} sections active</span>
              </div>

              <div className="space-y-4">
                {productSections.map((section, index) => (
                  <div key={section._key || index} className="p-4 bg-surface-container-lowest border border-[#E1E3E5] rounded-xl hover:shadow-[0px_2px_8px_rgba(0,0,0,0.02)] transition-all relative group flex flex-col gap-4">
                    {/* Position and basic setup */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#E1E3E5]/60">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-primary bg-primary-container/10 w-6 h-6 flex items-center justify-center rounded-full">{index + 1}</span>
                        <input type="text" value={section.title} onChange={(e) => handleItemChange('sections', index, 'title', e.target.value)} placeholder="Section Title" className="bg-transparent font-bold border-b border-transparent hover:border-[#E1E3E5] focus:border-primary focus:outline-none px-1 text-sm text-on-surface" />
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleMove('sections', index, 'up')} disabled={index === 0} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleMove('sections', index, 'down')} disabled={index === productSections.length - 1} className="p-1 rounded border border-[#E1E3E5] disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDelete('sections', index)} className="p-1 text-error hover:bg-error-container/10 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>

                    {/* Section customization options */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1 flex items-center gap-1">Collection Slug</label>
                        <input type="text" value={section.collectionSlug} onChange={(e) => handleItemChange('sections', index, 'collectionSlug', e.target.value)} placeholder="new-arrivals" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-xs rounded-lg font-mono" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-on-surface mb-1 flex items-center gap-1">Product Limit</label>
                        <input type="number" value={section.maxProducts} onChange={(e) => handleItemChange('sections', index, 'maxProducts', Number(e.target.value))} placeholder="8" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-xs rounded-lg" />
                      </div>
                      <div className="flex items-center gap-2 pt-5">
                        <input type="checkbox" id={`sm-${index}`} checked={section.showMoreButton} onChange={(e) => handleItemChange('sections', index, 'showMoreButton', e.target.checked)} className="rounded border-[#E1E3E5] text-primary focus:ring-primary h-4 w-4" />
                        <label htmlFor={`sm-${index}`} className="text-xs font-bold text-on-surface cursor-pointer select-none">Show More Button</label>
                      </div>

                      {/* Grid columns */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Grid Columns (D/T/M)</label>
                        <div className="grid grid-cols-3 gap-1">
                          <input type="number" min="1" max="6" value={section.gridColumns?.desktop || 4} onChange={(e) => handleItemChange('sections', index, 'gridColumns.desktop', Number(e.target.value))} placeholder="Desktop" className="bg-white border border-[#E1E3E5] px-1.5 py-1 text-xs rounded text-center" title="Desktop Columns" />
                          <input type="number" min="1" max="6" value={section.gridColumns?.tablet || 3} onChange={(e) => handleItemChange('sections', index, 'gridColumns.tablet', Number(e.target.value))} placeholder="Tablet" className="bg-white border border-[#E1E3E5] px-1.5 py-1 text-xs rounded text-center" title="Tablet Columns" />
                          <input type="number" min="1" max="6" value={section.gridColumns?.mobile || 2} onChange={(e) => handleItemChange('sections', index, 'gridColumns.mobile', Number(e.target.value))} placeholder="Mobile" className="bg-white border border-[#E1E3E5] px-1.5 py-1 text-xs rounded text-center" title="Mobile Columns" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Section */}
              <div className="bg-surface-container-lowest border border-[#E1E3E5] rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-on-surface flex items-center gap-2 text-sm uppercase tracking-wide text-on-surface-variant/90"><Plus className="w-4 h-4 text-primary" />Create Showcase Section</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div>
                    <label className="text-xs font-bold text-on-surface mb-1">Section Title</label>
                    <input type="text" value={newProductSection.title} onChange={(e) => setNewProductSection(prev => ({ ...prev, title: e.target.value }))} placeholder="Lawn Collection" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-xs rounded-lg" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-on-surface mb-1">Collection Slug</label>
                    <input type="text" value={newProductSection.collectionSlug} onChange={(e) => setNewProductSection(prev => ({ ...prev, collectionSlug: e.target.value }))} placeholder="lawn" className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-xs rounded-lg font-mono" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-on-surface mb-1">Limit Products</label>
                    <input type="number" value={newProductSection.maxProducts} onChange={(e) => setNewProductSection(prev => ({ ...prev, maxProducts: Number(e.target.value) }))} className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-xs rounded-lg" />
                  </div>
                  <div className="flex items-center gap-2 pb-3">
                    <input type="checkbox" id="nsm" checked={newProductSection.showMoreButton} onChange={(e) => setNewProductSection(prev => ({ ...prev, showMoreButton: e.target.checked }))} className="rounded border-[#E1E3E5] text-primary focus:ring-primary h-4 w-4" />
                    <label htmlFor="nsm" className="text-xs font-bold text-on-surface cursor-pointer select-none">Show More Button</label>
                  </div>
                </div>
                <div className="flex justify-end pt-2 border-t border-[#E1E3E5]/60">
                  <Button onClick={() => {
                    if (!newProductSection.title || !newProductSection.collectionSlug) { alert('Title and Collection Slug are required'); return; }
                    setProductSections(prev => [...prev, { ...newProductSection, _key: Math.random().toString(36).substring(2, 9) }]);
                    setNewProductSection({ title: '', collectionSlug: 'new-arrivals', maxProducts: 8, showMoreButton: true, gridColumns: { desktop: 4, tablet: 3, mobile: 2 } });
                  }} variant="filled" className="flex items-center gap-2"><Plus className="w-4 h-4" />Add Section</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PagesSettingsPage;
