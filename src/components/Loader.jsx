import React from 'react';
import { Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#FAF8F5] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
        className="flex flex-col items-center space-y-4"
      >
        <div className="w-16 h-16 rounded-3xl bg-[#111111] text-[#C8A96A] flex items-center justify-center shadow-2xl border border-[#C8A96A]/30">
          <Crown className="w-8 h-8 animate-bounce" />
        </div>
        <div className="text-center">
          <h2 className="font-serif text-2xl font-extrabold tracking-widest text-[#1E1E1E]">LUXORA</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#C8A96A] mt-1">
            HAUTE COUTURE MILANO
          </p>
        </div>
      </motion.div>

      <div className="w-32 h-1 bg-[#ECECEC] rounded-full overflow-hidden mt-8">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full bg-[#C8A96A]"
        />
      </div>
    </div>
  );
};

export default Loader;
