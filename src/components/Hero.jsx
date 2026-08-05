import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, RefreshCw, ShieldCheck, Sparkles, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { gsap } from 'gsap';

const Hero = () => {
  const { addToCart } = useCart();
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const heroImageRef = useRef(null);
  const featuredProduct = PRODUCTS.find((p) => p.id === 'luxe-003') || PRODUCTS[2];

  const [cmsConfig, setCmsConfig] = useState({
    heroTitle: 'Elevate Your Everyday Style',
    heroSubtitle: 'Discover premium quality products crafted for comfort, style and performance.',
    heroCtaText: 'Shop Now',
    heroCtaLink: '#trending',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop'
  });

  useEffect(() => {
    fetch('/api/v1/cms/public')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.config && Object.keys(data.config).length > 0) {
          setCmsConfig(prev => ({ ...prev, ...data.config }));
        }
      })
      .catch(err => console.error('CMS Sync Error:', err));
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
      );
    }
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.4 }
      );
    }
    if (heroImageRef.current) {
      gsap.fromTo(
        heroImageRef.current,
        { scale: 1.1 },
        { scale: 1, duration: 1.8, ease: 'power2.out' }
      );
    }
  }, [cmsConfig]);

  return (
    <section className="relative w-full px-4 sm:px-6 lg:px-8 pt-2 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Hero Container */}
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center shadow-luxury-md border border-[#ECECEC]">
          {/* Background Fashion Image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              ref={heroImageRef}
              src={cmsConfig.heroImage}
              alt={cmsConfig.heroTitle}
              className="w-full h-full object-cover object-center sm:object-[75%_20%] transition-transform duration-1000"
            />
            {/* Soft Warm Beige Overlay Gradient on Left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/98 via-[#FAF8F5]/85 to-transparent w-full lg:w-3/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden" />
          </div>

          {/* Hero Left Content Overlay */}
          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-xl space-y-6">
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#111111] text-[11px] font-bold uppercase tracking-widest border border-white shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>NEW COLLECTION 2026</span>
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden">
              <h1
                ref={titleRef}
                className="font-serif text-4xl sm:text-6xl lg:text-6xl font-extrabold text-[#1E1E1E] leading-[1.08] tracking-tight"
              >
                {cmsConfig.heroTitle}
              </h1>
            </div>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed max-w-md font-medium"
            >
              {cmsConfig.heroSubtitle}
            </p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-3 pt-1"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={cmsConfig.heroCtaLink || "#trending"}
                className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-luxury-md transition-all group"
              >
                <span>{cmsConfig.heroCtaText || "Shop Now"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A] group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#categories"
                className="inline-flex items-center justify-center bg-white/85 hover:bg-white text-[#1E1E1E] border border-[#ECECEC] px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider glass-panel shadow-sm transition-all"
              >
                <span>View Collection</span>
              </motion.a>
            </motion.div>

            {/* Integrated Floating Features Bar */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="pt-4 hidden sm:block"
            >
              <div className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-white/90 shadow-luxury-md max-w-lg grid grid-cols-3 gap-3 divide-x divide-[#ECECEC]">
                <div className="flex items-center gap-2.5 px-1">
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#C8A96A] shrink-0 shadow-sm">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[11px] font-bold text-[#1E1E1E] line-clamp-1">Free Shipping</h5>
                    <p className="text-[9px] text-[#6B6B6B] line-clamp-1">On orders over $50</p>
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

          {/* Floating Featured Product Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute bottom-6 right-6 z-20 hidden lg:flex items-center gap-4 glass-panel p-3.5 rounded-[22px] border border-white/90 shadow-luxury-lg max-w-xs animate-float"
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F3EFEA] shrink-0">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#C8A96A]">
                ICONIC PIECE
              </span>
              <h4 className="font-serif text-xs font-bold text-[#1E1E1E] truncate">
                Luxe Leather Bag
              </h4>
              <span className="font-serif text-sm font-extrabold text-[#1E1E1E]">
                $249.00
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => addToCart(featuredProduct, 'Nude Beige', 'One Size', 1)}
              className="w-9 h-9 rounded-full bg-[#111111] hover:bg-[#C8A96A] text-white hover:text-[#111111] flex items-center justify-center shadow-md transition-colors shrink-0"
              title="Quick Add to Bag"
            >
              <Plus className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
