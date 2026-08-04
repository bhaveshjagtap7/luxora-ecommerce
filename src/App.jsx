import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { QuickViewProvider } from './context/QuickViewContext';
import { SearchProvider } from './context/SearchContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';

import CustomCursor from './components/CustomCursor';
import SmoothReveal from './components/SmoothReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import PromoBanner from './components/PromoBanner';
import TrendingProducts from './components/TrendingProducts';
import FeaturesBar from './components/FeaturesBar';
import FeaturedCollection from './components/FeaturedCollection';
import BestSellerSlider from './components/BestSellerSlider';
import BrandStory from './components/BrandStory';
import Testimonials from './components/Testimonials';
import InstagramGallery from './components/InstagramGallery';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import AccountModal from './components/AccountModal';
import CustomerLiveChat from './components/CustomerLiveChat';
import LoyaltyHubModal from './components/LoyaltyHubModal';
import Loader from './components/Loader';

// Pages & Admin
import ShopPage from './pages/ShopPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import ComparePage from './pages/ComparePage';

import AdminLayout from './admin/AdminLayout';
import AdminAnalytics from './admin/AdminAnalytics';
import AdminHomepageBuilder from './admin/AdminHomepageBuilder';
import AdminMediaLibrary from './admin/AdminMediaLibrary';
import AdminProducts from './admin/AdminProducts';
import AdminOrders from './admin/AdminOrders';
import AdminCMS from './admin/AdminCMS';
import AdminCustomers from './admin/AdminCustomers';
import AdminLiveChat from './admin/AdminLiveChat';
import AdminInventory from './admin/AdminInventory';
import AdminRoles from './admin/AdminRoles';
import AdminSecurity from './admin/AdminSecurity';

gsap.registerPlugin(ScrollTrigger);

function HomepageContent({ onOpenAccount, onOpenLoyalty }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSelectCategory = (catName) => {
    setSelectedCategory(catName);
    const element = document.getElementById('trending');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onOpenAccount={onOpenAccount} onOpenLoyalty={onOpenLoyalty} />

      <main className="flex-1 space-y-4 pt-16">
        <SmoothReveal duration={0.6}>
          <Hero />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <CategorySection onSelectCategory={handleSelectCategory} />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <PromoBanner />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <TrendingProducts selectedCategoryFromHeader={selectedCategory} />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <FeaturesBar />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <FeaturedCollection />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <BestSellerSlider />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <BrandStory />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <Testimonials />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <InstagramGallery />
        </SmoothReveal>

        <SmoothReveal duration={0.6}>
          <Newsletter />
        </SmoothReveal>
      </main>

      <Footer />
    </>
  );
}

function MainAppContent() {
  const [loading, setLoading] = useState(true);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans selection:bg-[#C8A96A] selection:text-white overflow-x-hidden">
      <CustomCursor />

      <Routes>
        <Route
          path="/"
          element={
            <HomepageContent
              onOpenAccount={() => setIsAccountOpen(true)}
              onOpenLoyalty={() => setIsLoyaltyOpen(true)}
            />
          }
        />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
        <Route path="/compare" element={<ComparePage />} />

        {/* Enterprise Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminAnalytics />} />
          <Route path="builder" element={<AdminHomepageBuilder />} />
          <Route path="media" element={<AdminMediaLibrary />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="inventory" element={<AdminInventory />} />
          <Route path="categories" element={<AdminProducts />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="chat" element={<AdminLiveChat />} />
          <Route path="roles" element={<AdminRoles />} />
          <Route path="security" element={<AdminSecurity />} />
          <Route path="coupons" element={<AdminOrders />} />
          <Route path="cms" element={<AdminCMS />} />
          <Route path="support" element={<AdminCustomers />} />
        </Route>
      </Routes>

      {/* Global Drawers, Modals & Storefront Widgets */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <CustomerLiveChat />
      <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />
      <LoyaltyHubModal isOpen={isLoyaltyOpen} onClose={() => setIsLoyaltyOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <CompareProvider>
              <QuickViewProvider>
                <SearchProvider>
                  <MainAppContent />
                </SearchProvider>
              </QuickViewProvider>
            </CompareProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
