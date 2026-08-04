import React, { useState, useEffect } from 'react';
import {
  Sliders,
  ArrowUp,
  ArrowDown,
  Eye,
  Send,
  Plus,
  CheckCircle,
  Image as ImageIcon,
  Video,
  Clock,
  Settings,
  Sparkles,
  RefreshCw,
  X
} from 'lucide-react';

export default function AdminHomepageBuilder() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('layout');

  const fetchLayout = async () => {
    try {
      const res = await fetch('/api/v1/builder/config');
      const data = await res.json();
      if (data.success) {
        setSections(data.sections);
      }
    } catch (err) {
      console.error('Failed to fetch homepage builder config:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLayout();
  }, []);

  const moveSection = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= sections.length) return;

    const updated = [...sections];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;

    // Update display orders
    const reordered = updated.map((sec, idx) => ({ ...sec, displayOrder: idx + 1 }));
    setSections(reordered);
  };

  const toggleSection = (id) => {
    setSections(prev =>
      prev.map(sec => (sec.id === id ? { ...sec, isEnabled: !sec.isEnabled } : sec))
    );
  };

  const updateSectionText = (id, field, value) => {
    setSections(prev =>
      prev.map(sec => (sec.id === id ? { ...sec, [field]: value } : sec))
    );
  };

  const publishChanges = async () => {
    setPublishing(true);
    try {
      const res = await fetch('/api/v1/builder/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections })
      });
      const data = await res.json();
      if (data.success) {
        alert('Homepage changes published live successfully!');
      }
    } catch (err) {
      alert('Failed to publish changes.');
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Loading Homepage Builder Studio...</p>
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
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Drag & Drop Homepage Builder</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Customize section order, hero media, promos, and CTA buttons in real-time.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPreviewOpen(true)}
            className="px-4 py-2.5 bg-white border border-[#E2D4C9] text-[#111111] hover:bg-[#FAF8F5] rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <Eye className="w-4 h-4 text-[#C8A96A]" />
            <span>Live Preview</span>
          </button>

          <button
            onClick={publishChanges}
            disabled={publishing}
            className="px-5 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
          >
            {publishing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>Publish Instantly</span>
          </button>
        </div>
      </div>

      {/* Sections Builder List */}
      <div className="space-y-4">
        {sections.map((sec, index) => (
          <div
            key={sec.id || sec.sectionKey}
            className={`p-6 rounded-2xl border transition-all ${
              sec.isEnabled
                ? 'bg-white border-[#E2D4C9] shadow-sm hover:shadow-md'
                : 'bg-gray-100 border-gray-300 opacity-60'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Order & Reorder Buttons */}
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-[#111111] text-[#C8A96A] font-bold flex items-center justify-center text-xs shadow-sm">
                  #{index + 1}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#111111] uppercase tracking-wider">{sec.sectionKey}</span>
                    {sec.isEnabled ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gray-200 text-gray-700">
                        Disabled
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={sec.title || ''}
                    onChange={(e) => updateSectionText(sec.id, 'title', e.target.value)}
                    className="mt-1 font-serif text-sm font-bold text-[#111111] bg-transparent border-b border-transparent hover:border-[#C8A96A] focus:border-[#C8A96A] focus:outline-none w-full max-w-xs"
                  />
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => moveSection(index, 'up')}
                  disabled={index === 0}
                  className="p-2 rounded-lg bg-[#FAF8F5] border border-[#E2D4C9] hover:bg-[#C8A96A] hover:text-white disabled:opacity-30 transition-all"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => moveSection(index, 'down')}
                  disabled={index === sections.length - 1}
                  className="p-2 rounded-lg bg-[#FAF8F5] border border-[#E2D4C9] hover:bg-[#C8A96A] hover:text-white disabled:opacity-30 transition-all"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  onClick={() => toggleSection(sec.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                    sec.isEnabled ? 'bg-amber-100 text-amber-900 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                  }`}
                >
                  {sec.isEnabled ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-[#C8A96A]">
            <div className="p-4 bg-[#111111] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C8A96A]" />
                <span className="font-serif text-sm font-bold">Homepage Live Preview Studio</span>
              </div>
              <button onClick={() => setPreviewOpen(false)} className="text-white hover:text-[#C8A96A]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {sections.filter(s => s.isEnabled).map((sec) => (
                <div key={sec.id} className="p-6 bg-white rounded-2xl border border-[#E2D4C9] shadow-sm">
                  <span className="text-[10px] font-bold text-[#C8A96A] uppercase tracking-widest">{sec.sectionKey} SECTION</span>
                  <h3 className="font-serif text-xl font-bold text-[#111111] mt-1">{sec.title}</h3>
                  <p className="text-xs text-[#6B6B6B] mt-1">{sec.subtitle || 'Custom luxury homepage block'}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
