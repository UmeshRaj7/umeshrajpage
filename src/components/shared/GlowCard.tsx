"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GlowVariant = "cyan" | "violet" | "none";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: GlowVariant;
  /** Enable hover lift + scale */
  hover?: boolean;
  /** Render as a different element */
  as?: React.ElementType;
}

const glowBorderMap: Record<GlowVariant, string> = {
  cyan: "hover:border-[rgba(0,198,255,0.3)] hover:shadow-[0_0_32px_rgba(0,198,255,0.1),0_0_64px_rgba(0,198,255,0.06)]",
  violet:
    "hover:border-[rgba(121,40,202,0.3)] hover:shadow-[0_0_32px_rgba(121,40,202,0.1),0_0_64px_rgba(121,40,202,0.06)]",
  none: "",
};

export function GlowCard({
  children,
  className,
  glow = "cyan",
  hover = true,
  as: Tag = "div",
}: GlowCardProps) {
  const MotionTag = motion.create(Tag as "div");

  return (
    <MotionTag
      whileHover={hover ? { y: -5, scale: 1.012 } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "glass-card rounded-2xl transition-all duration-400",
        hover && glowBorderMap[glow],
        className
      )}
    >
      {children}
    </MotionTag>
  );
}
