import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner = () => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Left Promo Banner: Summer Sale */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden min-h-[320px] sm:min-h-[360px] flex items-center p-8 sm:p-12 shadow-luxury-md border border-[#ECECEC] group cursor-pointer bg-[#F3EFEA]"
        >
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"
            alt="Summer Sale Up to 50% Off"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Warm Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/80 to-transparent w-full lg:w-3/4" />

          {/* Left Overlay Text */}
          <div className="relative z-10 text-[#1E1E1E] max-w-xs space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#111111] text-[10px] font-bold uppercase tracking-wider shadow-xs border border-white">
              SUMMER SALE
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] leading-tight">
              Up to 50% Off
            </h3>
            <p className="text-xs text-[#6B6B6B] font-medium">On selected items</p>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#trending"
              className="inline-block bg-[#111111] hover:bg-[#2A2A2A] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all pt-2.5"
            >
              Shop Now
            </motion.a>
          </div>
        </motion.div>

        {/* Right Promo Banner: New Arrivals */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden min-h-[320px] sm:min-h-[360px] flex items-center p-8 sm:p-12 shadow-luxury-md border border-[#ECECEC] group cursor-pointer bg-[#F3EFEA]"
        >
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop"
            alt="Discover The Latest Trends"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Warm Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/80 to-transparent w-full lg:w-3/4" />

          {/* Left Overlay Text */}
          <div className="relative z-10 text-[#1E1E1E] max-w-xs space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#111111] text-[10px] font-bold uppercase tracking-wider shadow-xs border border-white">
              NEW ARRIVALS
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] leading-tight">
              Discover The Latest Trends
            </h3>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#trending"
              className="inline-block bg-[#111111] hover:bg-[#2A2A2A] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all pt-2.5"
            >
              Explore Now
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
