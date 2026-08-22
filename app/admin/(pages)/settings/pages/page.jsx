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
  AlertCircle
} from 'lucide-react';
import Button from '../../../../_components/Admin/Button';

const PagesSettingsPage = () => {
  const [selectedPage, setSelectedPage] = useState(null); // null | 'home' | 'about' | 'contact'
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [uploadingIndex, setUploadingIndex] = useState(null); // index of banner uploading, or 'new'
  const [generalError, setGeneralError] = useState('');
  
  const fileInputRefs = useRef([]);
  const newFileInputRef = useRef(null);

  // Form for adding a new banner
  const [newBanner, setNewBanner] = useState({
    imageAssetRef: '',
    imageUrl: '',
    href: '/collection/new-arrivals',
    tag: '',
    title: '',
    description: '',
    alt: ''
  });

  // Load existing settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/settings/general', { credentials: 'include' });
        const result = await res.json();
        if (result.success && result.settings) {
          const fetchedBanners = result.settings.heroBanners || [];
          // Map to local structure
          setBanners(fetchedBanners.map(b => ({
            _key: b._key || Math.random().toString(36).substring(2, 9),
            imageAssetRef: b.image?.asset?._ref || '',
            imageUrl: b.imageUrl || '',
            href: b.href || '',
            tag: b.tag || '',
            title: b.title || '',
            description: b.description || '',
            alt: b.image?.alt || ''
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

  const handleUploadImage = async (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be under 5MB');
      return;
    }

    if (index === 'new') {
      setUploadingIndex('new');
    } else {
      setUploadingIndex(index);
    }

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd, credentials: 'include' });
      const data = await res.json();
      
      if (data.success) {
        if (index === 'new') {
          setNewBanner(prev => ({
            ...prev,
            imageAssetRef: data.public_id,
            imageUrl: data.url
          }));
        } else {
          setBanners(prev => {
            const copy = [...prev];
            copy[index] = {
              ...copy[index],
              imageAssetRef: data.public_id,
              imageUrl: data.url
            };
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
      if (index === 'new' && newFileInputRef.current) {
        newFileInputRef.current.value = '';
      } else if (fileInputRefs.current[index]) {
        fileInputRefs.current[index].value = '';
      }
    }
  };

  const handleBannerChange = (index, field, value) => {
    setBanners(prev => {
      const copy = [...prev];
      copy[index] = {
        ...copy[index],
        [field]: value
      };
      return copy;
    });
  };

  const handleMove = (index, direction) => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === banners.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    setBanners(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  };

  const handleDelete = (index) => {
    if (confirm('Are you sure you want to remove this banner?')) {
      setBanners(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleAddNewBanner = () => {
    if (!newBanner.imageUrl) {
      alert('Please upload an image first');
      return;
    }

    setBanners(prev => [
      ...prev,
      {
        ...newBanner,
        _key: Math.random().toString(36).substring(2, 9)
      }
    ]);

    // Reset new banner form
    setNewBanner({
      imageAssetRef: '',
      imageUrl: '',
      href: '/collection/new-arrivals',
      tag: '',
      title: '',
      description: '',
      alt: ''
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('saving');

    // Convert back to schema structure
    const sanityHeroBanners = banners.map(b => ({
      _type: 'heroBanner',
      _key: b._key,
      image: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: b.imageAssetRef
        },
        alt: b.alt || ''
      },
      href: b.href,
      tag: b.tag || '',
      title: b.title || '',
      description: b.description || ''
    }));

    try {
      const res = await fetch('/api/settings/general', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ heroBanners: sanityHeroBanners }),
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

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-on-surface-variant font-body-md">Loading Page Settings...</p>
      </div>
    );
  }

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
          {/* Home Page Card */}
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
                Manage hero slideshow banners, promo items, and basic section displays.
              </p>
            </div>
            <div className="text-xs text-primary font-semibold mt-4">
              Click to edit details
            </div>
          </div>

          {/* About Page Card (Disabled) */}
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

          {/* Contact Page Card (Disabled) */}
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
                Setup map integrations, physical branch addresses, custom fields, and email forms.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Home Page Editor View */}
      {selectedPage === 'home' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E1E3E5] rounded-xl p-5 md:p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E1E3E5] pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-on-surface">Hero Carousel Slideshow Banners</h2>
              </div>
              <span className="text-xs text-on-surface-variant font-medium">
                {banners.length} {banners.length === 1 ? 'banner' : 'banners'} configured
              </span>
            </div>

            {/* Banners List */}
            {banners.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 bg-surface-container-lowest border-2 border-dashed border-[#E1E3E5] rounded-xl">
                <ImageIcon className="w-12 h-12 text-on-surface-variant/40 mb-3" />
                <p className="font-semibold text-on-surface">No hero banners added yet</p>
                <p className="text-xs text-on-surface-variant mt-1">Upload banner slides to show on your storefront homepage.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {banners.map((banner, index) => (
                  <div 
                    key={banner._key || index}
                    className="flex flex-col lg:flex-row gap-5 p-4 bg-surface-container-lowest border border-[#E1E3E5] rounded-xl hover:shadow-[0px_2px_8px_rgba(0,0,0,0.02)] transition-shadow relative group"
                  >
                    {/* Position and reordering controls */}
                    <div className="flex lg:flex-col justify-between lg:justify-center items-center gap-2 lg:border-r border-[#E1E3E5] lg:pr-4">
                      <button
                        onClick={() => handleMove(index, 'up')}
                        disabled={index === 0}
                        className="p-1.5 rounded-lg border border-[#E1E3E5] hover:bg-surface-container-high disabled:opacity-30 disabled:hover:bg-transparent"
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold text-primary bg-primary-container/10 w-7 h-7 flex items-center justify-center rounded-full">
                        {index + 1}
                      </span>
                      <button
                        onClick={() => handleMove(index, 'down')}
                        disabled={index === banners.length - 1}
                        className="p-1.5 rounded-lg border border-[#E1E3E5] hover:bg-surface-container-high disabled:opacity-30 disabled:hover:bg-transparent"
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Image Preview & Upload block */}
                    <div className="relative w-full lg:w-72 aspect-[2/1] rounded-lg overflow-hidden bg-surface-container-low border border-[#E1E3E5] flex-shrink-0 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                      {banner.imageUrl ? (
                        <>
                          <Image
                            src={banner.imageUrl}
                            alt={banner.alt || `Banner ${index + 1}`}
                            fill
                            style={{ objectFit: 'cover' }}
                            unoptimized
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                              onClick={() => fileInputRefs.current[index]?.click()}
                              className="px-3 py-1.5 text-xs bg-white text-black font-semibold rounded-lg shadow hover:bg-white/90 transition-colors"
                            >
                              Replace Image
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 p-3 text-center">
                          <ImageIcon className="w-8 h-8 text-on-surface-variant/40" />
                          <button
                            onClick={() => fileInputRefs.current[index]?.click()}
                            className="text-xs text-primary font-bold hover:underline"
                          >
                            Upload Image
                          </button>
                        </div>
                      )}

                      {uploadingIndex === index && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span className="text-xs font-semibold">Uploading...</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        ref={el => fileInputRefs.current[index] = el}
                        onChange={(e) => handleUploadImage(e, index)}
                        className="hidden"
                      />
                    </div>

                    {/* Banner Info Forms */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left form section */}
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1.5">
                            <Link2 className="w-3.5 h-3.5 text-on-surface-variant" />
                            Target Redirect Link
                          </label>
                          <input
                            type="text"
                            value={banner.href}
                            onChange={(e) => handleBannerChange(index, 'href', e.target.value)}
                            placeholder="/collection/new-arrivals"
                            className="w-full bg-white border border-[#E1E3E5] px-3 py-2 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1.5">
                            <Tag className="w-3.5 h-3.5 text-on-surface-variant" />
                            Tag Text (Optional)
                          </label>
                          <input
                            type="text"
                            value={banner.tag}
                            onChange={(e) => handleBannerChange(index, 'tag', e.target.value)}
                            placeholder="NEW COLLECTION"
                            className="w-full bg-white border border-[#E1E3E5] px-3 py-2 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-on-surface-variant" />
                            Alt Text (for accessibility)
                          </label>
                          <input
                            type="text"
                            value={banner.alt}
                            onChange={(e) => handleBannerChange(index, 'alt', e.target.value)}
                            placeholder="Handcrafted wooden dresser banner"
                            className="w-full bg-white border border-[#E1E3E5] px-3 py-2 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                      </div>

                      {/* Right form section */}
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1.5">
                            <Type className="w-3.5 h-3.5 text-on-surface-variant" />
                            Heading Title (Optional)
                          </label>
                          <input
                            type="text"
                            value={banner.title}
                            onChange={(e) => handleBannerChange(index, 'title', e.target.value)}
                            placeholder="Artisanal Living Spaces"
                            className="w-full bg-white border border-[#E1E3E5] px-3 py-2 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1.5">
                            <FileText className="w-3.5 h-3.5 text-on-surface-variant" />
                            Description Subtitle (Optional)
                          </label>
                          <textarea
                            value={banner.description}
                            onChange={(e) => handleBannerChange(index, 'description', e.target.value)}
                            placeholder="Discover custom handcrafted wooden furniture made with premium natural timber."
                            rows={3}
                            className="w-full bg-white border border-[#E1E3E5] px-3 py-2 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Delete action overlay button */}
                    <button
                      onClick={() => handleDelete(index)}
                      className="absolute top-3 right-3 p-1.5 rounded-lg border border-transparent text-on-surface-variant hover:text-error hover:border-error-container hover:bg-error-container/10 transition-all opacity-0 group-hover:opacity-100"
                      title="Delete Slide"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Slide Form Block */}
            <div className="bg-surface-container-lowest border border-[#E1E3E5] rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-on-surface flex items-center gap-2 text-sm uppercase tracking-wide text-on-surface-variant/95">
                <Plus className="w-4 h-4 text-primary" />
                Add New Banner Slide
              </h3>
              
              <div className="flex flex-col lg:flex-row gap-5">
                {/* Upload Thumbnail Box */}
                <div className="relative w-full lg:w-72 aspect-[2/1] rounded-lg overflow-hidden bg-surface-container-low border border-dashed border-[#E1E3E5] flex-shrink-0 flex flex-col items-center justify-center p-3 text-center">
                  {newBanner.imageUrl ? (
                    <>
                      <Image
                        src={newBanner.imageUrl}
                        alt="New Banner Preview"
                        fill
                        style={{ objectFit: 'cover' }}
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                        <button
                          onClick={() => newFileInputRef.current?.click()}
                          className="px-3 py-1.5 text-xs bg-white text-black font-semibold rounded-lg shadow hover:bg-white/95"
                        >
                          Change Image
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-8 h-8 text-on-surface-variant/40 mb-1" />
                      <button
                        onClick={() => newFileInputRef.current?.click()}
                        className="text-xs text-primary font-bold hover:underline"
                      >
                        Upload Slide Image
                      </button>
                      <p className="text-[10px] text-on-surface-variant/75 mt-1">Recommended ratio: 2:1 (e.g. 1920x960px)</p>
                    </>
                  )}

                  {uploadingIndex === 'new' && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="text-xs font-semibold">Uploading...</span>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    ref={newFileInputRef}
                    onChange={(e) => handleUploadImage(e, 'new')}
                    className="hidden"
                  />
                </div>

                {/* Form parameters */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">
                        <Link2 className="w-3.5 h-3.5 text-on-surface-variant" />
                        Target Redirect Link
                      </label>
                      <input
                        type="text"
                        value={newBanner.href}
                        onChange={(e) => setNewBanner(prev => ({ ...prev, href: e.target.value }))}
                        placeholder="/collection/new-arrivals"
                        className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">
                        <Tag className="w-3.5 h-3.5 text-on-surface-variant" />
                        Tag Text (Optional)
                      </label>
                      <input
                        type="text"
                        value={newBanner.tag}
                        onChange={(e) => setNewBanner(prev => ({ ...prev, tag: e.target.value }))}
                        placeholder="NEW COLLECTION"
                        className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">
                        <ImageIcon className="w-3.5 h-3.5 text-on-surface-variant" />
                        Alt Text (for accessibility)
                      </label>
                      <input
                        type="text"
                        value={newBanner.alt}
                        onChange={(e) => setNewBanner(prev => ({ ...prev, alt: e.target.value }))}
                        placeholder="Banner image alt descriptive details"
                        className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">
                        <Type className="w-3.5 h-3.5 text-on-surface-variant" />
                        Heading Title (Optional)
                      </label>
                      <input
                        type="text"
                        value={newBanner.title}
                        onChange={(e) => setNewBanner(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Minimalist & Handcrafted Design"
                        className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface flex items-center gap-1.5 mb-1">
                        <FileText className="w-3.5 h-3.5 text-on-surface-variant" />
                        Description Subtitle (Optional)
                      </label>
                      <textarea
                        value={newBanner.description}
                        onChange={(e) => setNewBanner(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Handmade luxury dresses."
                        rows={2}
                        className="w-full bg-white border border-[#E1E3E5] px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-[#E1E3E5]/60">
                <Button
                  onClick={handleAddNewBanner}
                  variant="filled"
                  className="flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Slide to Slideshow
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesSettingsPage;
