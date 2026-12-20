import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { STUDIO_CONFIG } from '../data/studio';
import { EDITORIAL_EASE } from '../hooks/useMotionConfig';

interface PreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function Preloader({ visible, onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const delay = prefersReduced ? 150 : 1650;
    const timer = window.setTimeout(onComplete, delay);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading studio"
          role="status"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: EDITORIAL_EASE } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF9F6]"
        >
          {/* Curtain reveal panels on exit */}
          <motion.div
            initial={{ y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { y: '-100%', transition: { duration: 0.95, ease: EDITORIAL_EASE } }
            }
            className="absolute inset-x-0 top-0 h-1/2 bg-[#FAF9F6]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { y: '100%', transition: { duration: 0.95, ease: EDITORIAL_EASE } }
            }
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FAF9F6]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.4, ease: EDITORIAL_EASE } }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center border border-[#C5A880]/70">
              <span className="font-serif text-2xl font-light tracking-[0.18em] text-[#1C1C1C] pl-[0.18em]">
                {STUDIO_CONFIG.monogram}
              </span>
            </div>

            <div className="overflow-hidden mt-6">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: 0.15, ease: EDITORIAL_EASE }}
                className="font-serif text-2xl md:text-3xl font-light tracking-[0.22em] uppercase text-[#1C1C1C]"
              >
                {STUDIO_CONFIG.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-2.5 text-[10px] tracking-[0.34em] uppercase text-[#6E6A66]"
            >
              {STUDIO_CONFIG.city}
            </motion.p>

            {/* Hairline champagne progress rule */}
            <div className="mt-8 h-[1px] w-36 bg-[#E5E0D8] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0.1 : 1.35, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#C5A880]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
