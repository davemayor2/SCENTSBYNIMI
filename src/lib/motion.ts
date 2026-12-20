import type { Transition } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const LUXURY_TRANSITION: Transition = {
  duration: 0.72,
  ease: LUXURY_EASE,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};
