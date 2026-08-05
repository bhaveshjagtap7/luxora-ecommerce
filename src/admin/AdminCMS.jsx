import React, { useState, useEffect } from 'react';
import {
  Sliders,
  Image as ImageIcon,
  Plus,
  Trash2,
  CheckCircle2,
  Save,
  Globe,
  MessageSquare,
  HelpCircle,
  FileText,
  Sparkles,
  RefreshCw,
  X,
  Megaphone
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function AdminCMS() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('settings');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // States
  const [banners, setBanners] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [config, setConfig] = useState({
    siteName: 'LUXORA',
    tagline: 'HAUTE COUTURE & LUXURY GOODS',
    announcementText: 'Complimentary Global Express Delivery & Gift Wrapping on Orders Over $500',
    contactEmail: 'concierge@luxorafashion.com',
    contactPhone: '+1 (800) 888-LUXORA',
    heroTitle: 'Elevate Your Everyday Style',
    heroSubtitle: 'Discover premium quality products crafted for comfort, style and performance.',
    heroCtaText: 'Shop Now',
    heroCtaLink: '#trending',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop',
    metaTitle: 'LUXORA — Luxury Fashion & Haute Couture Atelier',
    metaDescription: 'Shop high-end luxury fashion, Italian leather bags, Swiss tourbillons and tailored cashmere.',
    accentColor: '#C8A96A'
  });

  // Modal States
  const [bannerModal, setBannerModal] = useState(false);
  const [newBanner, setNewBanner] = useState({ title: '', subtitle: '', image: '', type: 'HERO', link: '/shop', buttonText: 'Shop Now' });

  const [faqModal, setFaqModal] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'General' });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/cms/public');
      const data = await res.json();
      if (data.success) {
        setBanners(data.banners || []);
        setBlogs(data.blogs || []);
        setFaqs(data.faqs || []);
        setTestimonials(data.testimonials || []);
        if (data.config && Object.keys(data.config).length > 0) {
          setConfig(prev => ({ ...prev, ...data.config }));
        }
      }
    } catch (err) {
      console.error('Failed to load CMS data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/v1/cms/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config })
      });
      const data = await res.json();
      if (data.success) {
        showToast('Website Settings published live!', 'success');
      }
    } catch (err) {
      showToast('Failed to save settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBanner = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/cms/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBanner)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Banner created', 'success');
        setBannerModal(false);
        fetchData();
      }
    } catch (err) {
      showToast('Failed to create banner', 'error');
    }
  };

  const handleDeleteBanner = async (id) => {
    try {
      await fetch(`/api/v1/cms/banners/${id}`, { method: 'DELETE' });
      showToast('Banner deleted', 'success');
      fetchData();
    } catch (err) {
      showToast('Failed to delete banner', 'error');
    }
  };

  const handleCreateFAQ = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/cms/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFaq)
      });
      const data = await res.json();
      if (data.success) {
        showToast('FAQ published', 'success');
        setFaqModal(false);
        fetchData();
      }
    } catch (err) {
      showToast('Failed to create FAQ', 'error');
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Connecting to Dynamic CMS Engine...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Complete CMS & Storefront Customizer</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Manage hero text, banners, announcement bar, FAQs, SEO metadata & styling tokens.</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-white border border-[#E2D4C9] p-1 rounded-2xl shadow-sm">
          {[
            { id: 'settings', label: 'Store Settings' },
            { id: 'banners', label: 'Banners & Hero' },
            { id: 'faqs', label: 'FAQs & Content' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === t.id ? 'bg-[#111111] text-[#C8A96A] shadow-md' : 'text-[#6B6B6B] hover:text-[#111111]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Global Store Settings */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl border border-[#E2D4C9] p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-4">
            <h2 className="font-serif text-lg font-bold text-[#111111]">Brand, Hero & Announcement Bar Settings</h2>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-md"
            >
              {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Publish Storefront Changes</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Brand / Site Name</label>
              <input
                type="text"
                value={config.siteName || ''}
                onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs font-bold text-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Tagline</label>
              <input
                type="text"
                value={config.tagline || ''}
                onChange={(e) => setConfig({ ...config, tagline: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs text-[#111111] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-[#111111] block mb-1">Top Announcement Bar Text</label>
              <input
                type="text"
                value={config.announcementText || ''}
                onChange={(e) => setConfig({ ...config, announcementText: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs text-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Hero Title</label>
              <input
                type="text"
                value={config.heroTitle || ''}
                onChange={(e) => setConfig({ ...config, heroTitle: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs font-bold text-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Hero Subtitle</label>
              <input
                type="text"
                value={config.heroSubtitle || ''}
                onChange={(e) => setConfig({ ...config, heroSubtitle: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs text-[#111111] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-[#111111] block mb-1">Hero Background Image URL</label>
              <input
                type="url"
                value={config.heroImage || ''}
                onChange={(e) => setConfig({ ...config, heroImage: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Concierge Email</label>
              <input
                type="email"
                value={config.contactEmail || ''}
                onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Concierge Phone</label>
              <input
                type="text"
                value={config.contactPhone || ''}
                onChange={(e) => setConfig({ ...config, contactPhone: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Meta Title (SEO)</label>
              <input
                type="text"
                value={config.metaTitle || ''}
                onChange={(e) => setConfig({ ...config, metaTitle: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Meta Description (SEO)</label>
              <input
                type="text"
                value={config.metaDescription || ''}
                onChange={(e) => setConfig({ ...config, metaDescription: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Banners */}
      {activeTab === 'banners' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-[#111111]">Active Promotional & Hero Banners</h2>
            <button
              onClick={() => setBannerModal(true)}
              className="px-4 py-2 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold text-xs rounded-xl flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Banner</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {banners.map((ban) => (
              <div key={ban.id} className="relative rounded-2xl overflow-hidden group shadow-md border border-[#E2D4C9]">
                <img src={ban.image} alt={ban.title} className="w-full h-52 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[9px] font-bold text-[#C8A96A] uppercase tracking-widest">{ban.type} BANNER</span>
                  <h4 className="font-serif font-bold text-lg mt-0.5">{ban.title}</h4>
                  <p className="text-xs text-[#D1D1D1]">{ban.subtitle}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2">
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Active on Storefront
                    </span>
                    <button
                      onClick={() => handleDeleteBanner(ban.id)}
                      className="p-1.5 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: FAQs */}
      {activeTab === 'faqs' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-[#111111]">Client FAQ Knowledge Base</h2>
            <button
              onClick={() => setFaqModal(true)}
              className="px-4 py-2 bg-[#111111] text-[#C8A96A] font-bold text-xs rounded-xl flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add FAQ Question</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-[#E2D4C9] p-6 space-y-4 shadow-sm">
            {faqs.map((faq) => (
              <div key={faq.id} className="p-4 bg-[#FAF8F5] border border-[#E2D4C9] rounded-2xl space-y-1">
                <span className="text-[9px] font-bold text-[#C8A96A] uppercase">{faq.category}</span>
                <h4 className="font-serif text-sm font-bold text-[#111111]">{faq.question}</h4>
                <p className="text-xs text-[#6B6B6B]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Banner Modal */}
      {bannerModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateBanner} className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Create Banner</h3>
              <button type="button" onClick={() => setBannerModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Banner Title</label>
              <input
                type="text"
                required
                value={newBanner.title}
                onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Subtitle</label>
              <input
                type="text"
                value={newBanner.subtitle}
                onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Image URL</label>
              <input
                type="url"
                required
                value={newBanner.image}
                onChange={(e) => setNewBanner({ ...newBanner, image: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Banner Type</label>
              <select
                value={newBanner.type}
                onChange={(e) => setNewBanner({ ...newBanner, type: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              >
                <option value="HERO">HERO BANNER</option>
                <option value="PROMO">PROMO BANNER</option>
                <option value="POPUP">PROMOTIONAL POPUP</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C8A96A] text-[#111111] font-bold rounded-xl text-xs uppercase"
            >
              Publish Banner
            </button>
          </form>
        </div>
      )}

      {/* Create FAQ Modal */}
      {faqModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateFAQ} className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Create FAQ Question</h3>
              <button type="button" onClick={() => setFaqModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Question</label>
              <input
                type="text"
                required
                value={newFaq.question}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Answer</label>
              <textarea
                required
                rows="3"
                value={newFaq.answer}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#111111] text-[#C8A96A] font-bold rounded-xl text-xs uppercase"
            >
              Save FAQ Entry
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
