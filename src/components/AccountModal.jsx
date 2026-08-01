import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const AccountModal = ({ isOpen, onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { addToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      addToast(`Welcome to Maison LUXORA, ${name || 'Valued Client'}! Your VIP account has been created.`, 'success');
    } else {
      addToast(`Welcome back to your Private Salon!`, 'success');
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#FAF8F5] rounded-[24px] max-w-md w-full p-8 shadow-2xl z-50 border border-white/20"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-[#6B6B6B] hover:text-[#1E1E1E] hover:bg-[#F3EFEA] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div className="text-center mb-6 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#C8A96A] mx-auto flex items-center justify-center shadow-md">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1E1E1E]">
              {isRegister ? 'Create VIP Membership' : 'Client Access Salon'}
            </h3>
            <p className="text-xs text-[#6B6B6B]">
              {isRegister
                ? 'Unlock private runway previews & complimentary concierge'
                : 'Enter your credentials to manage bespoke orders'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="relative">
                <User className="w-4 h-4 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white text-xs font-semibold pl-11 pr-4 py-3.5 rounded-xl border border-[#ECECEC] focus:outline-none focus:border-[#C8A96A]"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="w-4 h-4 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white text-xs font-semibold pl-11 pr-4 py-3.5 rounded-xl border border-[#ECECEC] focus:outline-none focus:border-[#C8A96A]"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white text-xs font-semibold pl-11 pr-4 py-3.5 rounded-xl border border-[#ECECEC] focus:outline-none focus:border-[#C8A96A]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-md transition-all mt-2"
            >
              <span>{isRegister ? 'Register Membership' : 'Sign In To Salon'}</span>
              <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#ECECEC] text-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-semibold text-[#C8A96A] hover:underline"
            >
              {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register Now"}
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#6B6B6B] mt-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>256-Bit Encrypted VIP Security</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AccountModal;
