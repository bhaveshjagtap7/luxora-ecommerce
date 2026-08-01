import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShoppingBag, Heart, Info, X } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success', image = null) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, image }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="pointer-events-auto flex items-center gap-3 p-4 bg-[#111111] text-white rounded-2xl shadow-2xl border border-white/10 glass-dark"
            >
              {toast.image ? (
                <img src={toast.image} alt="Product" className="w-10 h-10 object-cover rounded-lg border border-white/10" />
              ) : toast.type === 'cart' ? (
                <div className="w-10 h-10 rounded-full bg-[#C8A96A]/20 flex items-center justify-center text-[#C8A96A]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
              ) : toast.type === 'wishlist' ? (
                <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400">
                  <Heart className="w-5 h-5 fill-rose-400" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              )}

              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A96A]">Maison Luxora</p>
                <p className="text-sm font-medium text-white/90 line-clamp-1">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-white/40 hover:text-white transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
