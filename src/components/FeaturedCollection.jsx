import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Crown, Sparkles } from 'lucide-react';
import { useQuickView } from '../context/QuickViewContext';
import { PRODUCTS } from '../data/products';

const FeaturedCollection = () => {
  const { openQuickView } = useQuickView();

  const heroItem = PRODUCTS[0]; // Sovereign Cashmere Coat
  const secondaryItems = PRODUCTS.slice(1, 3); // Atelier Silk Gown & Monogram Tote

  return (
    <section id="featured" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] inline-flex items-center gap-1.5 mb-2">
          <Crown className="w-4 h-4" />
          The Private Atelier Selection
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#1E1E1E]">
          Featured Masterpieces
        </h2>
        <div className="w-12 h-0.5 bg-[#C8A96A] mx-auto mt-4 rounded-full" />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Large Bento Item */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 relative rounded-[20px] overflow-hidden min-h-[500px] bg-[#111111] border border-[#ECECEC] shadow-2xl group flex flex-col justify-end p-8 sm:p-12"
        >
          <img
            src={heroItem.image}
            alt={heroItem.name}
            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <div className="relative z-10 text-white max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8A96A] text-[#111111] text-[10px] font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3 h-3 fill-current" />
              Limited Edition • 100% Mongolian Cashmere
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold mb-3">
              {heroItem.name}
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
              {heroItem.description}
            </p>

            <div className="flex items-center gap-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-semibold block">Bespoke Price</span>
                <span className="font-serif text-2xl font-bold">${heroItem.price.toLocaleString()}</span>
              </div>
              <button
                onClick={() => openQuickView(heroItem)}
                className="inline-flex items-center gap-2 bg-[#C8A96A] hover:bg-[#B89655] text-[#111111] font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shadow-lg transition-all"
              >
                <span>Inspect Piece</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Secondary Stacked Bento Items */}
        <div className="flex flex-col gap-8">
          {secondaryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 * (idx + 1) }}
              className="relative rounded-[20px] overflow-hidden min-h-[235px] bg-[#111111] border border-[#ECECEC] shadow-luxury-md group flex items-end p-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="relative z-10 text-white w-full flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider block">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold line-clamp-1">{item.name}</h4>
                  <span className="font-serif text-sm font-semibold text-white/90">${item.price.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => openQuickView(item)}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-[#C8A96A] text-white hover:text-[#111111] flex items-center justify-center backdrop-blur-md transition-all border border-white/30"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
