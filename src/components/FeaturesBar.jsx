import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Headphones, Globe } from 'lucide-react';

const FeaturesBar = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Premium Quality',
      subtitle: 'Crafted with perfection',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Checkout',
      subtitle: '100% protected payments',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      subtitle: '24/7 dedicated support',
    },
    {
      icon: Globe,
      title: 'Worldwide Shipping',
      subtitle: 'Fast & reliable delivery',
    },
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-[24px] sm:rounded-[28px] border border-[#ECECEC] p-6 sm:p-8 shadow-luxury-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#ECECEC]"
      >
        {features.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <div
              key={index}
              className={`flex items-center gap-4 ${
                index !== 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] flex items-center justify-center text-[#C8A96A] shrink-0 shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#1E1E1E]">
                  {feat.title}
                </h4>
                <p className="text-xs text-[#6B6B6B] font-medium">
                  {feat.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default FeaturesBar;
