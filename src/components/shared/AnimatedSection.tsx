"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  blurIn,
  driftIn,
  emergeIn,
  scaleIn,
  maskRevealX,
  slideFromLeft,
  slideFromRight,
  slideFromBottom,
  scaleFromCenter,
} from "@/styles/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

// Each variant tells a different story — choose based on section character
type RevealVariant = 
  | "rise" | "drift" | "emerge" | "blur" | "scale" | "wipe"
  | "left" | "right" | "bottom" | "center";

const VARIANT_MAP: Record<RevealVariant, Variants> = {
  rise:   fadeInUp,        // default — gentle lift from below
  drift:  driftIn,         // slow meditative blur + rise (introspective)
  emerge: emergeIn,        // confident scale + rise (technical / showcase)
  blur:   blurIn,          // reveal from blur (cinematic)
  scale:  scaleIn,         // scale in from slightly smaller
  wipe:   maskRevealX,     // horizontal mask reveal (editorial)
  left:   slideFromLeft,   // slide from left
  right:  slideFromRight,  // slide from right
  bottom: slideFromBottom, // slide from bottom
  center: scaleFromCenter, // scale from center
};

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Which entry character to use */
  variant?: RevealVariant;
  /** Extra delay before animation starts (seconds) */
  delay?: number;
  /** Use stagger container variant instead (ignores variant) */
  stagger?: boolean;
  /** Trigger only once when entering viewport */
  once?: boolean;
  /** Viewport root margin for trigger offset */
  margin?: string;
  /** HTML tag to render */
  as?: React.ElementType;
}

export function AnimatedSection({
  children,
  className,
  variant = "rise",
  delay = 0,
  stagger = false,
  once = true,
  margin = "-8% 0px",
  as: Tag = "div",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref as React.RefObject<Element>, {
    once,
    margin: margin as Parameters<typeof useInView>[1] extends { margin?: infer M } ? M : never,
  });

  if (prefersReducedMotion) {
    const MotionTag = motion.create(Tag);
    return (
      <MotionTag ref={ref as React.RefObject<HTMLElement>} className={className}>
        {children}
      </MotionTag>
    );
  }

  const variants = stagger ? staggerContainer : VARIANT_MAP[variant];
  const MotionTag = motion.create(Tag);

  return (
    <MotionTag
      ref={ref as React.RefObject<HTMLElement>}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/** Convenience: stagger wrapper that also renders as a section tag */
export function AnimatedStaggerSection({
  children,
  className,
  delay = 0,
}: Pick<AnimatedSectionProps, "children" | "className" | "delay">) {
  return (
    <AnimatedSection stagger as="section" className={cn("", className)} delay={delay}>
      {children}
    </AnimatedSection>
  );
}


