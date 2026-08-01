import React from 'react';
import { TESTIMONIALS } from '../data/products';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] block mb-2">
          Global Connoisseur Reviews
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E1E1E]">
          Words From Our VIP Circle
        </h2>
        <div className="w-12 h-0.5 bg-[#C8A96A] mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid of Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="bg-white rounded-[20px] p-8 border border-[#ECECEC] shadow-luxury-md flex flex-col justify-between relative group hover:border-[#C8A96A]/50 transition-all duration-300"
          >
            <Quote className="w-10 h-10 text-[#F7F2E7] absolute top-6 right-6 pointer-events-none group-hover:text-[#C8A96A]/20 transition-colors" />

            <div className="space-y-4">
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C8A96A] text-[#C8A96A]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-sm text-[#1E1E1E]/90 italic leading-relaxed">
                "{item.comment}"
              </p>
            </div>

            {/* User Profile Footer */}
            <div className="flex items-center gap-4 pt-6 mt-6 border-t border-[#ECECEC]">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A96A]"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif text-sm font-bold text-[#1E1E1E]">{item.name}</h4>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A96A]" title="Verified VIP Buyer" />
                </div>
                <p className="text-[11px] text-[#6B6B6B] font-medium">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
