"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EyeRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Color accent for the glow (default: brand-accent cyan) */
  accentColor?: string;
}

export function EyeReveal({
  children,
  className,
  accentColor = "var(--brand-accent)",
}: EyeRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Eye opening: 0 = closed, 1 = fully open
  // Quick open as section enters view
  const eyeOpenness = useTransform(scrollYProgress, [0, 0.3, 0.6], [0, 0.5, 1]);

  // Lid positions - use percentage for clean animation
  // When closed (eyeOpenness=0): lids meet at 50%
  // When open (eyeOpenness=1): lids at 0% (top) and 100% (bottom)
  const upperLidY = useTransform(eyeOpenness, [0, 1], ["45%", "-5%"]);
  const lowerLidY = useTransform(eyeOpenness, [0, 1], ["-45%", "5%"]);

  // Subtle scale for content as it's revealed
  const contentScale = useTransform(eyeOpenness, [0, 1], [0.98, 1]);

  if (prefersReducedMotion) {
    return (
      <section className={cn("relative", className)}>
        {children}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className={cn("relative", className)}
    >
      {/* Content with subtle scale */}
      <motion.div
        className="relative"
        style={{ scale: contentScale }}
      >
        {children}
      </motion.div>

      {/* Upper eyelid - slides down from top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[55vh] pointer-events-none z-50"
        style={{
          y: upperLidY,
          background: "var(--brand-bg)",
        }}
      >
        {/* Curved edge with subtle glow */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-16 translate-y-[90%]"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lidGlowUpper" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Curved lid edge */}
          <path
            d="M0,0 Q50,10 100,0 L100,10 L0,10 Z"
            fill="var(--brand-bg)"
          />
          {/* Subtle glow line along curve */}
          <path
            d="M0,0 Q50,10 100,0"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.3"
            opacity="0.5"
          />
        </svg>
        
        {/* Inner shadow for depth */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
          }}
        />
      </motion.div>

      {/* Lower eyelid - slides up from bottom */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 h-[55vh] pointer-events-none z-50"
        style={{
          y: lowerLidY,
          background: "var(--brand-bg)",
        }}
      >
        {/* Curved edge */}
        <svg
          className="absolute top-0 left-0 right-0 w-full h-16 -translate-y-[90%]"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          {/* Curved lid edge */}
          <path
            d="M0,10 Q50,0 100,10 L100,0 L0,0 Z"
            fill="var(--brand-bg)"
          />
          {/* Subtle glow line along curve */}
          <path
            d="M0,10 Q50,0 100,10"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.3"
            opacity="0.5"
          />
        </svg>
        
        {/* Inner shadow for depth */}
        <div
          className="absolute top-0 left-0 right-0 h-20"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
