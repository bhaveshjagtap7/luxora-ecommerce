import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2, Share2 } from 'lucide-react';

const WishlistDrawer = () => {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleShareWishlist = () => {
    if (wishlist.length === 0) {
      showToast('Add items to your wishlist before sharing.', 'error');
      return;
    }
    const productSkus = wishlist.map(i => i.id || i.sku).join(',');
    const shareUrl = `${window.location.origin}/shop?wishlist=${encodeURIComponent(productSkus)}`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      showToast('Wishlist link copied to clipboard!', 'success');
    } else {
      showToast('Wishlist link generated!', 'info');
    }
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FAF8F5] text-[#1E1E1E] shadow-2xl z-50 flex flex-col justify-between border-l border-[#ECECEC]"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#ECECEC] bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <h3 className="font-serif text-lg font-bold">Saved Wishlist</h3>
                <span className="text-xs bg-[#111111] text-white px-2 py-0.5 rounded-full font-bold">
                  {wishlist.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShareWishlist}
                  className="p-2 text-[#C8A96A] hover:bg-[#FAF8F5] rounded-full transition-colors flex items-center gap-1 text-xs font-semibold"
                  title="Share Wishlist"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 text-[#6B6B6B] hover:text-[#1E1E1E] hover:bg-[#F3EFEA] rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-400">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#1E1E1E]">Your Wishlist is Empty</h4>
                  <p className="text-xs text-[#6B6B6B] max-w-xs">
                    Save your favorite haute couture items for later by tapping the heart icon.
                  </p>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="px-6 py-3 bg-[#111111] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 bg-white p-3 rounded-2xl border border-[#ECECEC] shadow-sm relative group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl bg-[#F3EFEA] shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="font-serif text-sm font-bold text-[#1E1E1E] line-clamp-1 pr-6">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="text-[#6B6B6B] hover:text-rose-500 p-1"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs font-bold text-[#C8A96A] mt-0.5">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          addToCart(item, null, null, 1);
                          toggleWishlist(item);
                        }}
                        className="mt-2 w-full py-2 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-xl text-[11px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#C8A96A]" />
                        <span>Move To Bag</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
