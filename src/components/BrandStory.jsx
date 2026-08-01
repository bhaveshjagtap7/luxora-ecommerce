import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, ShieldCheck, ArrowRight } from 'lucide-react';

const BrandStory = () => {
  return (
    <section id="brand-story" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="bg-[#F3EFEA] rounded-[32px] p-8 sm:p-14 lg:p-20 border border-[#ECECEC] shadow-luxury-md relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Stack with Floating Stat Badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[20px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop"
                alt="Artisan Craftsmanship at Maison LUXORA"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating Artisan Stat Card */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-6 sm:-right-6 glass-panel p-5 rounded-2xl border border-white/80 shadow-luxury-lg max-w-xs space-y-2">
              <div className="flex items-center gap-2 text-[#C8A96A]">
                <Award className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Master Guild Certified</span>
              </div>
              <p className="text-xs text-[#1E1E1E] font-medium leading-relaxed">
                Hand-cut, assembled, and finished by 3rd generation leather artisans in Florence, Italy.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Brand Manifesto Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-[#C8A96A] text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              Maison Heritage • Est. 1994
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] leading-tight">
              Where Couture Craft <br />
              <span className="text-[#C8A96A]">Meets Pure Emotion.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
              Founded on the quiet streets of Milan, LUXORA was conceived as an antidote to disposable fashion. Every garment, timepiece, and leather creation is born from months of meticulous pattern-making, sustainable sourcing, and unyielding reverence for tactile beauty.
            </p>

            <div className="grid grid-cols-2 gap-6 py-4 border-y border-[#ECECEC]">
              <div>
                <span className="font-serif text-3xl font-extrabold text-[#1E1E1E]">100%</span>
                <p className="text-xs text-[#6B6B6B] font-medium">Certified Organic & Ethical Sourcing</p>
              </div>
              <div>
                <span className="font-serif text-3xl font-extrabold text-[#1E1E1E]">35+</span>
                <p className="text-xs text-[#6B6B6B] font-medium">Hours of Hand Artistry Per Piece</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#trending"
                className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-white px-7 py-4 rounded-full text-xs font-semibold uppercase tracking-widest shadow-luxury-md transition-all group"
              >
                <span>Read Our Atelier Manifesto</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96A] group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center gap-2 text-xs font-serif italic text-[#1E1E1E]/80">
                <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
                <span>Signed by Master Atelier Director, Milan</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
