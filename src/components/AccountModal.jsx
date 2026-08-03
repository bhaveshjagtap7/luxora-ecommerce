import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Mail, Lock, User, ArrowRight, ShieldCheck, Phone, CheckCircle2, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const AccountModal = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState('login'); // 'login', 'register', 'otp', 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, register, verifyOTP, logout, user, isAdmin } = useAuth();
  const { addToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        const res = await login({ email, password });
        if (res?.success) {
          onClose();
        }
      } else if (mode === 'register') {
        const res = await register({ name, email, password, phone });
        if (res?.success) {
          setMode('otp');
        }
      } else if (mode === 'otp') {
        const res = await verifyOTP({ email, otpCode });
        if (res?.success) {
          setMode('login');
        }
      }
    } catch (err) {
      addToast(err.response?.data?.message || err.message || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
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

          {/* User Profile View if Logged In */}
          {user ? (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#111111] text-[#C8A96A] mx-auto flex items-center justify-center font-serif text-2xl font-bold shadow-md">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1E1E1E]">{user.name}</h3>
                <p className="text-xs text-[#6B6B6B] mt-1">{user.email}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-[#111111] text-[#C8A96A] text-[10px] font-bold tracking-widest uppercase rounded-full">
                  {user.role} VIP MEMBER
                </span>
              </div>

              {isAdmin && (
                <a
                  href="/admin"
                  className="block w-full py-3 bg-[#C8A96A] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#b59556] transition-all"
                >
                  Access Enterprise Admin Portal
                </a>
              )}

              <button
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="w-full py-3 bg-[#111111] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#2A2A2A] transition-all"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              {/* Logo Header */}
              <div className="text-center mb-6 space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#C8A96A] mx-auto flex items-center justify-center shadow-md">
                  <Crown className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1E1E1E]">
                  {mode === 'register' ? 'Create VIP Membership' : mode === 'otp' ? 'Verify OTP Code' : 'Client Access Salon'}
                </h3>
                <p className="text-xs text-[#6B6B6B]">
                  {mode === 'register'
                    ? 'Unlock private runway previews & complimentary concierge'
                    : mode === 'otp'
                    ? `Enter 6-digit code sent to ${email}`
                    : 'Enter your credentials to manage bespoke orders'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <>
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
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="Phone Number (Optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white text-xs font-semibold pl-11 pr-4 py-3.5 rounded-xl border border-[#ECECEC] focus:outline-none focus:border-[#C8A96A]"
                      />
                    </div>
                  </>
                )}

                {mode !== 'otp' && (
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
                )}

                {mode === 'otp' && (
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="6-Digit OTP Code"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      required
                      maxLength={6}
                      className="w-full bg-white text-sm tracking-widest text-center font-bold pl-11 pr-4 py-3.5 rounded-xl border border-[#ECECEC] focus:outline-none focus:border-[#C8A96A]"
                    />
                  </div>
                )}

                {mode !== 'otp' && (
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
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#111111] hover:bg-[#2A2A2A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-md transition-all mt-2 disabled:opacity-50"
                >
                  <span>
                    {isSubmitting
                      ? 'Processing...'
                      : mode === 'register'
                      ? 'Register Membership'
                      : mode === 'otp'
                      ? 'Verify Code'
                      : 'Sign In To Salon'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-[#ECECEC] text-center space-y-2">
                <button
                  onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
                  className="text-xs font-semibold text-[#C8A96A] hover:underline"
                >
                  {mode === 'register' ? 'Already have an account? Sign In' : "Don't have an account? Register Now"}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#6B6B6B] mt-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
                <span>256-Bit Encrypted VIP Security</span>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AccountModal;
