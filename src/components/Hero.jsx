import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full px-4 sm:px-6 lg:px-8 pt-2 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Hero Container */}
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center shadow-luxury-md border border-[#ECECEC]">
          {/* Background Fashion Couple Lifestyle Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
              alt="Elevate Your Everyday Style — LUXORA"
              className="w-full h-full object-cover object-center sm:object-[75%_25%]"
            />
            {/* Soft Warm Beige Overlay Gradient on Left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/98 via-[#FAF8F5]/80 to-transparent lg:w-3/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
          </div>

          {/* Hero Left Content Overlay */}
          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-xl space-y-6">
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#111111] text-[11px] font-bold uppercase tracking-wider border border-white shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>NEW COLLECTION 2026</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-6xl font-extrabold text-[#1E1E1E] leading-[1.1] tracking-tight"
            >
              Elevate Your <br />
              <span className="text-[#1E1E1E]">Everyday Style</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed max-w-md font-medium"
            >
              Discover premium quality products crafted for comfort, style and performance. Tailored for those who demand distinction.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-3 pt-1"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#trending"
                className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-luxury-md transition-all"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A]" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#categories"
                className="inline-flex items-center justify-center bg-white/80 hover:bg-white text-[#1E1E1E] border border-[#ECECEC] px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider glass-panel shadow-sm transition-all"
              >
                <span>View Collection</span>
              </motion.a>
            </motion.div>

            {/* Integrated Floating Glassmorphic Features Bar */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-4"
            >
              <div className="glass-panel p-4 rounded-2xl border border-white/90 shadow-luxury-md max-w-lg grid grid-cols-3 gap-3 divide-x divide-[#ECECEC]">
                <div className="flex items-center gap-2.5 px-1">
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#C8A96A] shrink-0 shadow-sm">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[11px] font-bold text-[#1E1E1E] line-clamp-1">Free Shipping</h5>
                    <p className="text-[9px] text-[#6B6B6B] line-clamp-1">On orders over $300</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pl-3">
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#C8A96A] shrink-0 shadow-sm">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[11px] font-bold text-[#1E1E1E] line-clamp-1">Easy Returns</h5>
                    <p className="text-[9px] text-[#6B6B6B] line-clamp-1">30 days return policy</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pl-3">
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#C8A96A] shrink-0 shadow-sm">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[11px] font-bold text-[#1E1E1E] line-clamp-1">Secure Payment</h5>
                    <p className="text-[9px] text-[#6B6B6B] line-clamp-1">100% secure checkout</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
