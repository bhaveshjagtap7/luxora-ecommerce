import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useQuickView } from '../context/QuickViewContext';
import { Heart, Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { openQuickView } = useQuickView();

  const isSaved = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      className="group bg-white rounded-[24px] border border-[#ECECEC] p-3.5 sm:p-4 shadow-luxury-sm hover:shadow-luxury-md hover:border-[#C8A96A]/40 transition-all duration-300 flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/5] rounded-[18px] overflow-hidden bg-[#F3EFEA] mb-4">
        {/* Main Product Image */}
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-full bg-[#111111] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-[#C8A96A]" />
              NEW
            </span>
          )}
          {product.discount && (
            <span className="px-2.5 py-1 rounded-full bg-[#C8A96A] text-[#111111] text-[10px] font-bold uppercase tracking-wider shadow-sm">
              {product.discount}
            </span>
          )}
        </div>

        {/* Top Right Wishlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
            isSaved
              ? 'bg-rose-500 text-white'
              : 'bg-white/80 hover:bg-white text-[#1E1E1E] hover:text-rose-500 glass-panel'
          }`}
          title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </motion.button>

        {/* Quick View & Add To Cart Overlay Buttons */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openQuickView(product)}
            className="w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-[#1E1E1E] hover:text-[#C8A96A] flex items-center justify-center shadow-lg transition-colors glass-panel"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              addToCart(
                product,
                product.colors ? product.colors[selectedColorIdx]?.name : null,
                product.sizes ? product.sizes[0] : null,
                1
              )
            }
            className="flex-1 h-10 rounded-xl bg-[#111111] hover:bg-[#2A2A2A] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Add To Bag</span>
          </motion.button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="space-y-2">
        {/* Category & Rating Row */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A96A]">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-[#1E1E1E]">
            <Star className="w-3.5 h-3.5 fill-[#C8A96A] text-[#C8A96A]" />
            <span className="font-bold text-xs">{product.rating}</span>
            <span className="text-[10px] text-[#6B6B6B]">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3
          onClick={() => openQuickView(product)}
          className="font-serif text-sm font-bold text-[#1E1E1E] hover:text-[#C8A96A] transition-colors line-clamp-1 cursor-pointer"
        >
          {product.name}
        </h3>

        {/* Color Swatch Dots */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 py-1">
            {product.colors.map((color, cIdx) => (
              <button
                key={cIdx}
                onClick={() => setSelectedColorIdx(cIdx)}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColorIdx === cIdx
                    ? 'ring-2 ring-[#C8A96A] ring-offset-1 scale-110 border-transparent'
                    : 'border-[#ECECEC] hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}

        {/* Pricing Row */}
        <div className="flex items-baseline gap-2 pt-1 border-t border-[#ECECEC]">
          <span className="font-serif text-base font-extrabold text-[#1E1E1E]">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#6B6B6B] line-through font-medium">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
