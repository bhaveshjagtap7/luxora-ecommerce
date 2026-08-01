import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    addToast('Welcome to the LUXORA Private Circle. Your 15% VIP code is LUXE15', 'success');
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-[32px] overflow-hidden bg-[#111111] text-white p-8 sm:p-14 lg:p-20 shadow-2xl border border-white/10">
        {/* Background Accent Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A96A]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FAF8F5]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8A96A]/20 text-[#C8A96A] text-xs font-semibold uppercase tracking-widest border border-[#C8A96A]/30"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Client Invitation</span>
          </motion.div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            Join The Maison Private Circle
          </h2>

          <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-lg mx-auto">
            Receive private invitations to confidential runway previews, bespoke capsule releases, and complimentary personal stylist consultations.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl flex items-center justify-center gap-3 text-emerald-300 text-sm font-semibold max-w-md mx-auto"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>You are officially subscribed! Check your inbox for your 15% VIP welcome code.</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-4">
              <div className="relative w-full">
                <Mail className="w-5 h-5 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full bg-white/10 text-white placeholder-white/40 pl-12 pr-4 py-4 rounded-full text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C8A96A] border border-white/10 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C8A96A] hover:bg-[#B89655] text-[#111111] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-luxury-gold transition-all duration-300 shrink-0"
              >
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-[10px] text-white/40 uppercase tracking-widest pt-2">
            Respect for privacy guaranteed • Unsubscribe at any time
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
