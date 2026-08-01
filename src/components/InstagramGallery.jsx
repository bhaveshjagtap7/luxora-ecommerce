import React from 'react';
import { INSTAGRAM_POSTS, PRODUCTS } from '../data/products';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';
import { useCart } from '../context/CartContext';

const InstagramGallery = () => {
  const { addToCart } = useCart();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 border-b border-[#ECECEC] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] flex items-center gap-1.5 mb-1">
            <FaInstagram className="w-4 h-4 text-[#C8A96A]" />
            @luxora.official
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E1E1E]">
            Curated Editorial Grid
          </h2>
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold uppercase tracking-wider text-[#1E1E1E] hover:text-[#C8A96A] transition-colors mt-2 sm:mt-0 inline-flex items-center gap-1.5"
        >
          <span>Follow On Instagram</span>
          <FaInstagram className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {INSTAGRAM_POSTS.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group relative rounded-2xl overflow-hidden aspect-square shadow-luxury-sm bg-[#F3EFEA] border border-[#ECECEC]"
          >
            <img
              src={post.image}
              alt="LUXORA Editorial"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] font-bold uppercase text-[#C8A96A]">{post.handle}</span>
                <div className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span className="text-[10px] font-bold">{post.likes}</span>
                </div>
              </div>

              <button
                onClick={() => addToCart(PRODUCTS[idx % PRODUCTS.length], null, null, 1)}
                className="w-full py-2 bg-white/90 hover:bg-white text-[#111111] rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md glass-panel"
              >
                <ShoppingBag className="w-3 h-3 text-[#C8A96A]" />
                <span>Shop Look</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default InstagramGallery;
