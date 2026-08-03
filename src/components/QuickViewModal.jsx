import React, { useState } from 'react';
import { useQuickView } from '../context/QuickViewContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, Sparkles, Check } from 'lucide-react';

const QuickViewModal = () => {
  const { selectedProduct, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) return null;

  const isSaved = isInWishlist(selectedProduct.id);

  const colors = selectedProduct.colors || [{ name: 'Standard', hex: '#1E1E1E' }];
  const sizes = selectedProduct.sizes || ['One Size'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-[#FAF8F5] rounded-[24px] max-w-4xl w-full overflow-hidden shadow-2xl z-50 border border-white/40 my-auto"
        >
          {/* Close button */}
          <button
            onClick={closeQuickView}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#1E1E1E] flex items-center justify-center shadow-md transition-all glass-panel"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Image Gallery */}
            <div className="relative bg-[#F3EFEA] p-6 flex flex-col justify-center items-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-luxury-md"
              />

              {/* Badges */}
              <div className="absolute top-8 left-8 flex flex-col gap-2">
                {selectedProduct.isNew && (
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3 text-[#C8A96A]" />
                    Atelier New
                  </span>
                )}
                {selectedProduct.discount && (
                  <span className="px-3 py-1 rounded-full bg-[#C8A96A] text-[#111111] text-[10px] font-bold uppercase tracking-widest shadow-sm">
                    {selectedProduct.discount}
                  </span>
                )}
              </div>
            </div>

            {/* Right Product Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A]">
                    {selectedProduct.category}
                  </span>
                  <div className="flex items-center gap-1 text-[#1E1E1E]">
                    <Star className="w-4 h-4 fill-[#C8A96A] text-[#C8A96A]" />
                    <span className="font-bold">{selectedProduct.rating}</span>
                    <span className="text-xs text-[#6B6B6B]">({selectedProduct.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#1E1E1E] leading-tight mb-2">
                  {selectedProduct.name}
                </h2>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-serif text-2xl font-extrabold text-[#1E1E1E]">
                    ${selectedProduct.price.toLocaleString()}
                  </span>
                  {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-sm text-[#6B6B6B] line-through font-medium">
                      ${selectedProduct.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Color Selector */}
                {colors.length > 0 && (
                  <div className="mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#1E1E1E] block mb-2">
                      Select Shade: <span className="text-[#C8A96A]">{colors[selectedColor]?.name}</span>
                    </span>
                    <div className="flex items-center gap-3">
                      {colors.map((c, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedColor(i)}
                          className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                            selectedColor === i
                              ? 'ring-2 ring-[#C8A96A] ring-offset-2 scale-110 border-transparent'
                              : 'border-[#ECECEC]'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        >
                          {selectedColor === i && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {sizes.length > 0 && (
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#1E1E1E] block mb-2">
                      Select Size:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedSize(i)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            selectedSize === i
                              ? 'bg-[#111111] text-[#C8A96A] shadow-md'
                              : 'bg-white text-[#1E1E1E] border border-[#ECECEC] hover:border-[#C8A96A]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#ECECEC]">
                {/* Quantity & Bag Row */}
                <div className="flex items-center gap-3">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-[#ECECEC] bg-white rounded-full p-1">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full hover:bg-[#F3EFEA] flex items-center justify-center font-bold text-xs text-[#1E1E1E]"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-[#1E1E1E]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-full hover:bg-[#F3EFEA] flex items-center justify-center font-bold text-xs text-[#1E1E1E]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct, colors[selectedColor]?.name, sizes[selectedSize], quantity);
                      closeQuickView();
                    }}
                    className="flex-1 py-3.5 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-md transition-all"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#C8A96A]" />
                    <span>Add To Bag (${(selectedProduct.price * quantity).toLocaleString()})</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-all border ${
                      isSaved
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'bg-white text-[#1E1E1E] border-[#ECECEC] hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#6B6B6B] pt-2">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#C8A96A]" />
                    Complimentary Express Delivery
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
                    100% Authenticity Guarantee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
