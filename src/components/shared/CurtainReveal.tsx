"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/styles/animations";

interface CurtainRevealProps {
  children: React.ReactNode;
  duration?: number; // Total reveal duration (ms)
  delay?: number; // Delay before reveal starts (ms)
  onComplete?: () => void;
}

export function CurtainReveal({
  children,
  duration = 1800,
  delay = 500,
  onComplete,
}: CurtainRevealProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showCurtain, setShowCurtain] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsRevealed(true);
      setShowCurtain(false);
      onComplete?.();
      return;
    }

    // Start reveal after delay
    const revealTimeout = setTimeout(() => {
      setIsRevealed(true);
    }, delay);

    // Hide curtain after animation completes
    const hideTimeout = setTimeout(() => {
      setShowCurtain(false);
      onComplete?.();
    }, delay + duration);

    return () => {
      clearTimeout(revealTimeout);
      clearTimeout(hideTimeout);
    };
  }, [delay, duration, prefersReducedMotion, onComplete]);

  return (
    <div className="relative">
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isRevealed ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: duration / 1000, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.div>

      {/* Curtain overlays - split into two halves for dramatic effect */}
      <AnimatePresence>
        {showCurtain && (
          <>
            {/* Left curtain */}
            <motion.div
              className="fixed inset-y-0 left-0 w-1/2 z-[100] pointer-events-none"
              style={{ background: "var(--brand-bg)" }}
              initial={{ x: 0 }}
              animate={isRevealed ? { x: "-100%" } : { x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: duration / 1000, ease: EASE_CINEMATIC }}
            >
              {/* Accent edge */}
              <div
                className="absolute top-0 right-0 w-px h-full"
                style={{
                  background: "linear-gradient(to bottom, transparent, var(--brand-accent), transparent)",
                }}
              />
            </motion.div>

            {/* Right curtain */}
            <motion.div
              className="fixed inset-y-0 right-0 w-1/2 z-[100] pointer-events-none"
              style={{ background: "var(--brand-bg)" }}
              initial={{ x: 0 }}
              animate={isRevealed ? { x: "100%" } : { x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: duration / 1000, ease: EASE_CINEMATIC }}
            >
              {/* Accent edge */}
              <div
                className="absolute top-0 left-0 w-px h-full"
                style={{
                  background: "linear-gradient(to bottom, transparent, var(--brand-accent), transparent)",
                }}
              />
            </motion.div>

            {/* Center loading indicator */}
            <motion.div
              className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none"
              initial={{ opacity: 1 }}
              animate={isRevealed ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col items-center gap-4">
                {/* Animated logo/spinner */}
                <motion.div
                  className="w-16 h-16 rounded-full border-2 border-brand-accent/30"
                  style={{
                    borderTopColor: "var(--brand-accent)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <span className="font-mono text-xs tracking-[0.3em] text-brand-text-muted uppercase">
                  Loading
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
