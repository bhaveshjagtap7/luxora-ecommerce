import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Sparkles, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
    isFreeShipping,
    clearCart
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { addToast } = useToast();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LUXE2026' || promoCode.trim().toUpperCase() === 'LUXE15') {
      setDiscountApplied(true);
      addToast('15% VIP Promo Code Applied Successfully!', 'success');
    } else {
      addToast('Invalid promo code. Use LUXE2026', 'info');
    }
  };

  const finalTotal = discountApplied ? subtotal * 0.85 : subtotal;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      setIsCartOpen(false);
      addToast('Thank you! Your order has been placed with Maison LUXORA.', 'success');
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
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
                <ShoppingBag className="w-5 h-5 text-[#C8A96A]" />
                <h3 className="font-serif text-lg font-bold">Your Shopping Bag</h3>
                <span className="text-xs bg-[#111111] text-white px-2 py-0.5 rounded-full font-bold">
                  {cart.reduce((a, c) => a + c.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-[#6B6B6B] hover:text-[#1E1E1E] hover:bg-[#F3EFEA] rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Indicator */}
            <div className="p-4 bg-[#F7F2E7] border-b border-[#ECECEC] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1E1E1E]">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#C8A96A]" />
                  {isFreeShipping ? (
                    <span className="text-emerald-700 font-bold">Complimentary Express Shipping Unlocked!</span>
                  ) : (
                    <span>Add ${(freeShippingThreshold - subtotal).toFixed(2)} for Free Worldwide Shipping</span>
                  )}
                </span>
                <span>{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-[#ECECEC]">
                <div
                  className="h-full bg-[#C8A96A] transition-all duration-500 rounded-full"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F3EFEA] flex items-center justify-center text-[#C8A96A]">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#1E1E1E]">Your Bag is Empty</h4>
                  <p className="text-xs text-[#6B6B6B] max-w-xs">
                    Discover our spring/summer couture collection and elevate your wardrobe.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-3 bg-[#111111] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors"
                  >
                    Explore Atelier
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartItemId}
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
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-[#6B6B6B] hover:text-rose-500 p-1"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#6B6B6B] mt-0.5">
                          Color: <span className="font-semibold text-[#1E1E1E]">{item.selectedColor}</span> | Size:{' '}
                          <span className="font-semibold text-[#1E1E1E]">{item.selectedSize}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-[#ECECEC] rounded-lg bg-[#FAF8F5]">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="p-1 text-[#6B6B6B] hover:text-[#1E1E1E]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#1E1E1E]">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="p-1 text-[#6B6B6B] hover:text-[#1E1E1E]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="font-serif text-sm font-extrabold text-[#1E1E1E]">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#ECECEC] space-y-4 shadow-luxury-lg">
                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo Code (LUXE2026)"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF8F5] border border-[#ECECEC] rounded-xl focus:outline-none focus:border-[#C8A96A]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#111111] text-white text-xs font-semibold rounded-xl hover:bg-[#2A2A2A]"
                  >
                    Apply
                  </button>
                </form>

                {discountApplied && (
                  <div className="flex items-center justify-between text-xs text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg">
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> 15% VIP Discount Applied
                    </span>
                    <span>-${(subtotal * 0.15).toFixed(2)}</span>
                  </div>
                )}

                {/* Subtotal breakdown */}
                <div className="space-y-1.5 text-xs text-[#6B6B6B]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1E1E1E]">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Express Shipping</span>
                    <span className="font-semibold text-[#1E1E1E]">
                      {isFreeShipping ? 'COMPLIMENTARY' : '$25.00'}
                    </span>
                  </div>
                  <div className="flex justify-between font-serif text-base font-extrabold text-[#1E1E1E] pt-2 border-t border-[#ECECEC]">
                    <span>Estimated Total</span>
                    <span className="text-[#C8A96A]">${finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-md transition-all duration-300"
                >
                  {isCheckingOut ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#C8A96A]" />
                      <span>Proceed To Secure Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
