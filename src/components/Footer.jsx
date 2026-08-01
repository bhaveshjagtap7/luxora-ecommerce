import React from 'react';
import { Crown, ArrowUp, ShieldCheck } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Top Branding Row */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-12 border-b border-white/10 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#C8A96A]/20 flex items-center justify-center text-[#C8A96A] border border-[#C8A96A]/30">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-2xl font-extrabold tracking-widest block text-white">LUXORA</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#C8A96A]">HAUTE COUTURE MILANO</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C8A96A] hover:text-[#111111] flex items-center justify-center transition-colors border border-white/10">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C8A96A] hover:text-[#111111] flex items-center justify-center transition-colors border border-white/10">
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C8A96A] hover:text-[#111111] flex items-center justify-center transition-colors border border-white/10">
              <FaXTwitter className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-[#C8A96A] text-[#111111] hover:bg-white flex items-center justify-center transition-all ml-4 shadow-luxury-gold"
              title="Back To Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12 border-b border-white/10">
          {/* Col 1: About */}
          <div className="col-span-2 space-y-4 pr-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Maison Philosophy</h4>
            <p className="text-xs text-white/70 leading-relaxed">
              LUXORA stands for understated grandeur, timeless aesthetics, and sustainable luxury craftsmanship. Hand-tailored in Milan, Paris, and Florence.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C8A96A] font-semibold pt-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Certified Carbon Neutral Atelier</span>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Departments</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#categories" className="hover:text-[#C8A96A] transition-colors">Men's Apparel</a></li>
              <li><a href="#categories" className="hover:text-[#C8A96A] transition-colors">Women's Couture</a></li>
              <li><a href="#categories" className="hover:text-[#C8A96A] transition-colors">Leather Goods</a></li>
              <li><a href="#categories" className="hover:text-[#C8A96A] transition-colors">Haute Horlogerie</a></li>
              <li><a href="#categories" className="hover:text-[#C8A96A] transition-colors">Vermeil Fine Jewelry</a></li>
            </ul>
          </div>

          {/* Col 3: Concierge */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">VIP Concierge</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#" className="hover:text-[#C8A96A] transition-colors">Bespoke Styling</a></li>
              <li><a href="#" className="hover:text-[#C8A96A] transition-colors">Express Delivery & Returns</a></li>
              <li><a href="#" className="hover:text-[#C8A96A] transition-colors">Authenticity Check</a></li>
              <li><a href="#" className="hover:text-[#C8A96A] transition-colors">Care & Repair Salon</a></li>
              <li><a href="#" className="hover:text-[#C8A96A] transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Col 4: Flagships */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">Salons & Ateliers</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><span className="font-semibold text-white">Milan:</span> Via Montenapoleone 14</li>
              <li><span className="font-semibold text-white">Paris:</span> Rue Saint-Honoré 228</li>
              <li><span className="font-semibold text-white">New York:</span> Madison Avenue 740</li>
              <li><span className="font-semibold text-white">Tokyo:</span> Ginza Chuo-ku 6</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Icons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 LUXORA Haute Couture. All Rights Reserved. Designed for Exceptional Tastes.</p>
          
          <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-[#C8A96A]">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>AMEX</span>
            <span>APPLE PAY</span>
            <span>KLARNA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
