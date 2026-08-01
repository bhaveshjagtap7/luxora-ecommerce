import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useSearch } from '../context/SearchContext';
import MegaMenu from './MegaMenu';
import { Search, Heart, ShoppingBag, User, Menu, X, Crown, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onOpenAccount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { setIsCartOpen, totalItems } = useCart();
  const { setIsWishlistOpen, wishlistCount } = useWishlist();
  const { openSearch } = useSearch();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-[#111111] text-white text-[11px] font-medium tracking-widest uppercase py-2 px-4 text-center flex items-center justify-center gap-2 border-b border-white/10">
        <Sparkles className="w-3.5 h-3.5 text-[#C8A96A] animate-pulse" />
        <span>Complimentary Express Delivery & Returns On Orders Over $300</span>
        <span className="hidden sm:inline text-[#C8A96A] font-semibold">| Code: LUXE2026</span>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#FAF8F5]/90 backdrop-blur-xl border-[#ECECEC] shadow-luxury-sm py-4'
            : 'bg-[#FAF8F5] border-[#ECECEC]/60 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Mobile Menu Toggle & Desktop Nav Links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-[#F3EFEA] text-[#1E1E1E] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <ul className="hidden lg:flex items-center gap-8 text-xs uppercase font-semibold tracking-wider text-[#1E1E1E]">
              <li>
                <a href="#" className="hover:text-[#C8A96A] transition-colors py-2">
                  Home
                </a>
              </li>
              <li
                onMouseEnter={() => setActiveMegaCategory('collections')}
                className="relative py-2 cursor-pointer group"
              >
                <span className="hover:text-[#C8A96A] transition-colors flex items-center gap-1">
                  Collections
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </li>
              <li
                onMouseEnter={() => setActiveMegaCategory('shop')}
                className="relative py-2 cursor-pointer group"
              >
                <span className="hover:text-[#C8A96A] transition-colors flex items-center gap-1">
                  Shop
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </li>
              <li>
                <a href="#trending" className="hover:text-[#C8A96A] transition-colors py-2">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#brand-story" className="hover:text-[#C8A96A] transition-colors py-2">
                  Atelier Story
                </a>
              </li>
            </ul>
          </div>

          {/* Center: Brand Logo */}
          <a href="#" className="flex flex-col items-center group">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#C8A96A] group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-widest text-[#1E1E1E]">
                LUXORA
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.3em] font-medium text-[#C8A96A] -mt-1">
              HAUTE COUTURE • MILAN
            </span>
          </a>

          {/* Right: Icons (Search, Account, Wishlist, Cart) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search */}
            <button
              onClick={openSearch}
              className="p-2.5 rounded-full hover:bg-[#F3EFEA] text-[#1E1E1E] hover:text-[#C8A96A] transition-all relative group"
              title="Search Collections"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Account */}
            <button
              onClick={onOpenAccount}
              className="hidden sm:flex p-2.5 rounded-full hover:bg-[#F3EFEA] text-[#1E1E1E] hover:text-[#C8A96A] transition-all"
              title="VIP Client Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2.5 rounded-full hover:bg-[#F3EFEA] text-[#1E1E1E] hover:text-rose-500 transition-all relative"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C8A96A] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-white px-3.5 py-2 rounded-full shadow-luxury-sm transition-all duration-300 group"
            >
              <ShoppingBag className="w-4 h-4 text-[#C8A96A] group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold tracking-wider">{totalItems}</span>
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {activeMegaCategory && (
            <MegaMenu
              isOpen={Boolean(activeMegaCategory)}
              onClose={() => setActiveMegaCategory(null)}
              activeCategory={activeMegaCategory}
            />
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FAF8F5] border-b border-[#ECECEC] px-6 py-6 space-y-4 shadow-2xl"
          >
            <ul className="space-y-3 text-sm font-medium uppercase tracking-wider text-[#1E1E1E]">
              <li>
                <a
                  href="#"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#ECECEC]"
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#ECECEC]"
                >
                  <span>Collections & Departments</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </a>
              </li>
              <li>
                <a
                  href="#trending"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#ECECEC]"
                >
                  <span>New Arrivals</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </a>
              </li>
              <li>
                <a
                  href="#featured"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#ECECEC]"
                >
                  <span>Featured Haute Couture</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </a>
              </li>
              <li>
                <a
                  href="#brand-story"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#ECECEC]"
                >
                  <span>Maison Heritage Story</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </a>
              </li>
            </ul>

            <div className="pt-4 flex items-center justify-around border-t border-[#ECECEC]">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E1E1E]"
              >
                <User className="w-4 h-4 text-[#C8A96A]" />
                VIP Account
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsWishlistOpen(true);
                }}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E1E1E]"
              >
                <Heart className="w-4 h-4 text-rose-500" />
                Wishlist ({wishlistCount})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
