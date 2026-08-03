import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, Truck, Check, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import orderService from '../services/orderService';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, subtotal, isFreeShipping, clearCart } = useCart();
  const { showToast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: 'Genevieve Laurent',
    email: 'genevieve@luxora.com',
    phone: '+1 (555) 123-4567',
    addressLine1: '740 Park Avenue',
    addressLine2: 'Penthouse B',
    city: 'New York',
    state: 'NY',
    postalCode: '10021',
    country: 'United States',
  });

  const tax = subtotal * 0.08;
  const shipping = isFreeShipping ? 0 : 50;
  const total = subtotal + tax + shipping - discountAmount;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    try {
      const res = await orderService.validateCoupon(couponCode, subtotal);
      if (res.success) {
        setDiscountAmount(res.discount);
        showToast(`Coupon applied! Savings of $${res.discount}`, 'success');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Invalid coupon code', 'error');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Your shopping bag is empty', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const orderPayload = {
        items: cart.map((i) => ({
          productId: i.id || i.productId,
          variantId: i.variantId || null,
          quantity: i.quantity,
          variantPrice: i.price,
          image: i.image,
        })),
        shippingAddress: formData,
        paymentMethod,
        couponCode: discountAmount > 0 ? couponCode : undefined,
      };

      const res = await orderService.createOrder(orderPayload);
      if (res.success && res.order) {
        clearCart();
        showToast('Order confirmed successfully!', 'success');
        navigate(`/order-confirmation/${res.order.orderNumber}`);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to place order', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans">
      <Navbar />

      <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center">Bespoke Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Shipping Form & Payment Selection */}
          <div className="lg:col-span-7 space-y-8">
            {/* Address Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-4">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#C8A96A]" />
                <span>1. Concierge Shipping Address</span>
              </h3>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3.5 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3.5 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Street Address</label>
                  <input
                    type="text"
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3.5 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3.5 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Postal Code</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3.5 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-4">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#C8A96A]" />
                <span>2. Payment Gateway</span>
              </h3>

              <div className="grid grid-cols-3 gap-4">
                {['COD', 'STRIPE', 'RAZORPAY'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      paymentMethod === pm
                        ? 'border-[#C8A96A] bg-[#111111] text-[#C8A96A] font-bold shadow-md'
                        : 'border-[#E2D4C9] bg-[#FAF8F5] text-[#1E1E1E]'
                    }`}
                  >
                    <span className="text-xs tracking-wider uppercase font-bold block">{pm}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-6">
              <h3 className="font-serif text-lg font-bold border-b border-[#F0ECE1] pb-4">Order Summary</h3>

              {/* Items List */}
              <div className="space-y-4 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-lg shadow-sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#1E1E1E] truncate">{item.name}</p>
                      <p className="text-[10px] text-[#6B6B6B]">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon (e.g. LUXORA10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 bg-[#FAF8F5] text-xs font-semibold px-4 py-2.5 rounded-xl border border-[#E2D4C9]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#111111] text-[#C8A96A] text-xs font-bold uppercase rounded-xl"
                >
                  Apply
                </button>
              </form>

              {/* Calculations */}
              <div className="space-y-2 border-t border-[#F0ECE1] pt-4 text-xs font-semibold">
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Estimated Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Express Global Shipping</span>
                  <span>{isFreeShipping ? 'COMPLIMENTARY' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#1E1E1E] border-t border-[#F0ECE1] pt-3">
                  <span>Total Amount</span>
                  <span className="text-[#C8A96A]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full py-4 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-md transition-all"
              >
                <span>{isSubmitting ? 'Processing Order...' : 'Confirm & Place Order'}</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
