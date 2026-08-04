import React, { useState, useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import { useQuickView } from '../context/QuickViewContext';
import { PRODUCTS } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, ArrowRight, Tag, SlidersHorizontal } from 'lucide-react';

const SearchModal = () => {
  const { isSearchOpen, closeSearch, searchQuery, setSearchQuery } = useSearch();
  const { openQuickView } = useQuickView();
  const [skuQuery, setSkuQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPriceFilter, setMaxPriceFilter] = useState(10000);

  if (!isSearchOpen) return null;

  const trendingTags = ['Cashmere Overcoat', 'Silk Wrap Gown', 'Monogram Tote', 'Tourbillon Gold', 'Venetian Loafers', 'LUX-COAT-001'];
  const categoriesList = ['All', 'Coats & Jackets', 'Dresses & Gowns', 'Handbags', 'Watches & Jewelry', 'Footwear'];

  const results = PRODUCTS.filter((p) => {
    const matchesQuery = !searchQuery.trim() ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPriceFilter;

    return matchesQuery && matchesCategory && matchesPrice;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative bg-[#FAF8F5] rounded-[28px] max-w-3xl w-full p-6 sm:p-8 shadow-2xl z-50 border border-[#C8A96A]/30"
        >
          {/* Top Search Input Row */}
          <div className="relative mb-4">
            <Search className="w-6 h-6 text-[#C8A96A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="AI Smart Search by Title, Material, Category or SKU (e.g. LUX-WATCH-001)..."
              autoFocus
              className="w-full bg-white text-[#111111] placeholder-[#6B6B6B] pl-14 pr-12 py-4 rounded-2xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#C8A96A] border border-[#E2D4C9] shadow-inner"
            />
            <button
              onClick={closeSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-[#6B6B6B] hover:text-[#111111] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Advanced Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-3 rounded-xl border border-[#E2D4C9]">
            <div className="flex items-center gap-2 overflow-x-auto py-1">
              <SlidersHorizontal className="w-4 h-4 text-[#C8A96A]" />
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#111111] text-[#C8A96A]'
                      : 'text-[#6B6B6B] hover:text-[#111111] bg-[#FAF8F5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Trending Searches Tags */}
          {!searchQuery && (
            <div className="space-y-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Popular Atelier Searches & SKUs
              </span>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#111111] hover:text-[#C8A96A] text-[#111111] text-xs font-medium border border-[#E2D4C9] transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <Tag className="w-3 h-3 text-[#C8A96A]" />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results List */}
          <div className="max-h-96 overflow-y-auto space-y-3 pt-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B6B6B] block mb-2">
              {results.length} Masterpiece Results Match Your Query
            </span>

            {results.length > 0 ? (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    openQuickView(product);
                    closeSearch();
                  }}
                  className="flex items-center gap-4 p-3.5 bg-white hover:bg-[#F4F1EA] rounded-2xl border border-[#E2D4C9] cursor-pointer transition-all group shadow-sm"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl bg-[#FAF8F5]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider">
                        {product.category}
                      </span>
                      {product.sku && (
                        <span className="text-[9px] font-mono text-[#8C733E] bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2D4C9]">
                          SKU: {product.sku}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-sm font-bold text-[#111111] group-hover:text-[#C8A96A] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs font-bold text-[#111111]">${product.price.toLocaleString()}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-[#C8A96A] transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-xs text-[#6B6B6B]">
                No luxury items matching "{searchQuery}" were found in our atelier catalog.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SearchModal;
