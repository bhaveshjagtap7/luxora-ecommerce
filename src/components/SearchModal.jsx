import React from 'react';
import { useSearch } from '../context/SearchContext';
import { useQuickView } from '../context/QuickViewContext';
import { PRODUCTS } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';

const SearchModal = () => {
  const { isSearchOpen, closeSearch, searchQuery, setSearchQuery } = useSearch();
  const { openQuickView } = useQuickView();

  if (!isSearchOpen) return null;

  const trendingTags = ['Cashmere Overcoat', 'Silk Wrap Gown', 'Monogram Tote', 'Tourbillon Gold', 'Venetian Loafers'];

  const results = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative bg-[#FAF8F5] rounded-[24px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl z-50 border border-white/20"
        >
          {/* Top Search Input Row */}
          <div className="relative mb-6">
            <Search className="w-6 h-6 text-[#C8A96A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, material (e.g. Cashmere, Silk)..."
              autoFocus
              className="w-full bg-white text-[#1E1E1E] placeholder-[#6B6B6B] pl-14 pr-12 py-4 rounded-2xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#C8A96A] border border-[#ECECEC] shadow-inner"
            />
            <button
              onClick={closeSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-[#6B6B6B] hover:text-[#1E1E1E] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Trending Searches Tags */}
          {!searchQuery && (
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Trending Atelier Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-3.5 py-2 rounded-full bg-white hover:bg-[#111111] hover:text-[#C8A96A] text-[#1E1E1E] text-xs font-medium border border-[#ECECEC] transition-all shadow-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results List */}
          {searchQuery && (
            <div className="max-h-96 overflow-y-auto space-y-3 pt-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#6B6B6B] block mb-2">
                {results.length} Haute Couture Results Found
              </span>

              {results.length > 0 ? (
                results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      openQuickView(product);
                      closeSearch();
                    }}
                    className="flex items-center gap-4 p-3 bg-white hover:bg-[#F3EFEA] rounded-2xl border border-[#ECECEC] cursor-pointer transition-all group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-xl bg-[#F3EFEA]"
                    />
                    <div className="flex-1">
                      <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider">
                        {product.category}
                      </span>
                      <h4 className="font-serif text-sm font-bold text-[#1E1E1E] group-hover:text-[#C8A96A] transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs font-bold text-[#1E1E1E]">${product.price.toLocaleString()}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#1E1E1E] group-hover:bg-[#111111] group-hover:text-[#C8A96A] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-xs text-[#6B6B6B]">
                  No luxury items matching "{searchQuery}" were found. Try another search.
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SearchModal;
