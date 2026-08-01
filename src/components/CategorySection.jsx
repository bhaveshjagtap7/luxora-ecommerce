import React from 'react';
import { CATEGORIES } from '../data/products';
import { motion } from 'framer-motion';

const CategorySection = ({ onSelectCategory }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <section id="categories" className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Categories Circular Row Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 justify-items-center"
      >
        {CATEGORIES.map((cat) => (
          <motion.div
            key={cat.id}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            onClick={() => onSelectCategory && onSelectCategory(cat.name)}
            className="group cursor-pointer flex flex-col items-center text-center w-full max-w-[150px]"
          >
            {/* Circular Image Container */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-[#ECECEC] via-white to-[#C8A96A] group-hover:to-[#111111] transition-all duration-500 shadow-luxury-sm group-hover:shadow-luxury-md">
              <div className="w-full h-full rounded-full overflow-hidden relative bg-[#F3EFEA]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Category Details */}
            <div className="mt-3 space-y-0.5">
              <h3 className="font-serif text-sm font-bold text-[#1E1E1E] group-hover:text-[#C8A96A] transition-colors">
                {cat.name}
              </h3>
              <span className="text-[11px] font-medium text-[#6B6B6B] tracking-wide block">
                {cat.count}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CategorySection;
