import { type Variants } from "framer-motion";

// ─── Easing Curves ───────────────────────────────────────────────
export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.4, 0, 0.2, 1] as const;
export const EASE_ELEGANT = [0.25, 0.46, 0.45, 0.94] as const;

// ─── Fade Variants ───────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_CINEMATIC },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_CINEMATIC },
  },
};

// ─── Slide Variants ──────────────────────────────────────────────
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_CINEMATIC },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_CINEMATIC },
  },
};

// ─── Scale Variants ──────────────────────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_CINEMATIC },
  },
};

export const scaleInBounce: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
    },
  },
};

// ─── Stagger Containers ──────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_CINEMATIC },
  },
};

// ─── Reveal Effects ──────────────────────────────────────────────
export const maskRevealX: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.0, ease: EASE_CINEMATIC },
  },
};

export const maskRevealY: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 0.85, ease: EASE_CINEMATIC },
  },
};

// ─── Glow / Ambient ──────────────────────────────────────────────
export const glowPulse: Variants = {
  initial: { opacity: 0.3, scale: 1 },
  animate: {
    opacity: [0.3, 0.7, 0.3],
    scale: [1, 1.05, 1],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export const floatY: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-8, 0, -8],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
};

// ─── Hover Micro-interactions ────────────────────────────────────
export const cardHover = {
  whileHover: { y: -5, scale: 1.015 },
  transition: { duration: 0.3, ease: EASE_CINEMATIC },
};

export const buttonHover = {
  whileHover: { scale: 1.04 },
  whileTap: { scale: 0.97 },
  transition: { duration: 0.2, ease: EASE_SMOOTH },
};

// ─── Page Transitions ────────────────────────────────────────────
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_CINEMATIC },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
};

// ─── Cinematic Word / Line Reveals ───────────────────────────────
/**
 * Wrap each word/line in overflow-hidden, then animate with this variant.
 * Parent: use wordRevealContainer.
 */
export const wordRevealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "105%", rotate: 1.5 },
  visible: {
    opacity: 1,
    y: "0%",
    rotate: 0,
    transition: { duration: 0.72, ease: EASE_CINEMATIC },
  },
};

// ─── Blur-in Reveal ──────────────────────────────────────────────
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", scale: 0.97 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: { duration: 0.75, ease: EASE_CINEMATIC },
  },
};

// ─── Section Rhythm Variants ─────────────────────────────────────
// Drift: meditative, slow — for introspective rooms (About, Writing, Personal)
export const driftIn: Variants = {
  hidden: { opacity: 0, y: 48, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: EASE_CINEMATIC },
  },
};

// Emerge: confident precision — for technical rooms (Skills showcase)
export const emergeIn: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 22 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE_CINEMATIC },
  },
};

// ─── Directional Section Reveals ─────────────────────────────────
export const slideFromLeft: Variants = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: EASE_CINEMATIC },
  },
};

export const slideFromRight: Variants = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: EASE_CINEMATIC },
  },
};

export const slideFromBottom: Variants = {
  hidden: { y: 80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: EASE_CINEMATIC },
  },
};

export const scaleFromCenter: Variants = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_CINEMATIC },
  },
};

// ─── Bit Mascot Animations ───────────────────────────────────────
export const bitFloat: Variants = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const bitBlink: Variants = {
  open: { scaleY: 1 },
  closed: { scaleY: 0.1, transition: { duration: 0.1 } },
};

// ─── Glitch Effect ───────────────────────────────────────────────
export const glitchShake: Variants = {
  idle: { x: 0, opacity: 1 },
  glitch: {
    x: [0, -3, 3, -2, 2, 0],
    opacity: [1, 0.8, 1, 0.9, 1],
    transition: { duration: 0.3, ease: "linear" },
  },
};
