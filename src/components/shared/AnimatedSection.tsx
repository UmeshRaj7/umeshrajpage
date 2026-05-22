"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/styles/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Extra delay before animation starts (seconds) */
  delay?: number;
  /** Use stagger container variant instead of fadeInUp */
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

  const variants = stagger ? staggerContainer : fadeInUp;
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
