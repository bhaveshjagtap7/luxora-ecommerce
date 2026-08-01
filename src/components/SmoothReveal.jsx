import React from 'react';
import { motion } from 'framer-motion';

const SmoothReveal = ({ children, delay = 0, yOffset = 25, duration = 0.6, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1] // GPU fast cubic bezier
      }}
      style={{ willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SmoothReveal;
