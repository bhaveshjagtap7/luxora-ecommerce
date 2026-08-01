import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const MegaMenu = ({ isOpen, onClose, activeCategory }) => {
  if (!isOpen) return null;

  const menuData = {
    collections: {
      title: 'Haute Couture Collections',
      subcategories: [
        {
          name: 'Ready-To-Wear',
          items: ['Cashmere Overcoats', 'Silk Wrap Gowns', 'Merino Knitwear', 'Tailored Trousers', 'Structure Trenches']
        },
        {
          name: 'Leather Atelier',
          items: ['Iconic Monogram Totes', 'Woven Intrecciato Crossbody', 'Nappa Shoulder Bags', 'Travel Holdalls']
        },
        {
          name: 'Haute Horlogerie',
          items: ['Flying Tourbillon Gold', 'Minimalist Dress Watches', 'Automatic Chronographs', 'Bespoke Straps']
        }
      ],
      promo: {
        title: 'Spring / Summer 2026 Lookbook',
        subtitle: 'Explore the Tuscan Riviera Edit',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
        cta: 'Discover Editorial'
      }
    },
    shop: {
      title: 'Shop By Department',
      subcategories: [
        {
          name: 'Apparel',
          items: ['Men Couture', 'Women Elegance', 'Unisex Essentials', 'Evening Gowns']
        },
        {
          name: 'Footwear & Accs',
          items: ['Venetian Loafers', 'Stiletto Heels', 'Titanium Aviators', 'Vermeil Gold Jewelry']
        },
        {
          name: 'Limited Editions',
          items: ['Private Reserve 2026', 'Atelier Milan Exclusives', 'Numbered Timepieces']
        }
      ],
      promo: {
        title: 'Private VIP Access',
        subtitle: 'Complimentary Bespoke Monogramming',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop',
        cta: 'Explore Benefits'
      }
    }
  };

  const activeData = menuData[activeCategory] || menuData.collections;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-[#FAF8F5]/98 backdrop-blur-2xl border-b border-[#ECECEC] shadow-2xl z-40 py-10 px-6 sm:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Subcategories list */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {activeData.subcategories.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] border-b border-[#ECECEC] pb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {cat.name}
              </h4>
              <ul className="space-y-2.5">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <a
                      href="#trending"
                      onClick={onClose}
                      className="text-sm text-[#1E1E1E]/80 hover:text-[#C8A96A] hover:translate-x-1 transition-all duration-200 block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Featured Editorial Banner */}
        <div className="relative rounded-2xl overflow-hidden group shadow-luxury-md border border-[#ECECEC]">
          <img
            src={activeData.promo.image}
            alt={activeData.promo.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8A96A] mb-1">Featured Highlight</span>
            <h5 className="font-serif text-lg font-bold leading-tight mb-1">{activeData.promo.title}</h5>
            <p className="text-xs text-white/80 mb-3">{activeData.promo.subtitle}</p>
            <a
              href="#featured"
              onClick={onClose}
              className="inline-flex items-center text-xs font-semibold text-[#C8A96A] hover:text-white transition-colors gap-1.5 group/btn"
            >
              {activeData.promo.cta}
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MegaMenu;
