import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const PageCurtain: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#261815] flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center"
          >
            <p className="font-serif-luxury tracking-[0.34em] text-2xl sm:text-3xl text-[#FAF6F0] font-normal">
              EMPORIUM
            </p>
            <div className="mx-auto mt-3 h-[1px] w-14 bg-[#C8A870]/70" />
            <p className="mt-3 text-[10px] uppercase tracking-[0.32em] text-[#C8A870]">
              Maggam Works Atelier
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

