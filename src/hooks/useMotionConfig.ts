import type { Transition, Variants } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_TRANSITION: Transition = {
  duration: 0.9,
  ease: EDITORIAL_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const maskRevealVariants: Variants = {
  hidden: { y: '108%' },
  visible: (delay = 0) => ({
    y: '0%',
    transition: {
      duration: 1.0,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};
