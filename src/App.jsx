import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { QuickViewProvider } from './context/QuickViewContext';
import { SearchProvider } from './context/SearchContext';

import CustomCursor from './components/CustomCursor';
import SmoothReveal from './components/SmoothReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import PromoBanner from './components/PromoBanner';
import TrendingProducts from './components/TrendingProducts';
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
import Loader from './components/Loader';

function MainAppContent() {
  const [loading, setLoading] = useState(true);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  const handleSelectCategory = (catName) => {
    setSelectedCategory(catName);
    const element = document.getElementById('trending');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans selection:bg-[#C8A96A] selection:text-white overflow-x-hidden">
      {/* Luxury Awwwards Custom Follower Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Navbar onOpenAccount={() => setIsAccountOpen(true)} />

      {/* Main Content Flow */}
      <main className="flex-1 space-y-4">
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

      {/* Footer */}
      <SmoothReveal duration={0.6}>
        <Footer />
      </SmoothReveal>

      {/* Global Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <QuickViewProvider>
            <SearchProvider>
              <MainAppContent />
            </SearchProvider>
          </QuickViewProvider>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
