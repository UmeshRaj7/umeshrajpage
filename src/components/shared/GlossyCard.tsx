"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlossyCardProps {
  children: ReactNode;
  className?: string;
  /** Enable shine sweep effect on hover */
  shine?: boolean;
  /** Enable glow effect on hover */
  glow?: boolean;
  /** Enable scale effect on hover */
  scale?: boolean;
}

export function GlossyCard({
  children,
  className,
  shine = true,
  glow = true,
  scale = true,
}: GlossyCardProps) {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl",
        "bg-[var(--brand-surface)] border border-[var(--brand-border)]",
        "backdrop-blur-sm",
        glow && "hover:shadow-[0_0_30px_var(--brand-accent-glow)]",
        "transition-shadow duration-300",
        className
      )}
      whileHover={scale ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Content */}
      {children}

      {/* Glossy shine sweep effect */}
      {shine && (
        <div
          className={cn(
            "absolute inset-0 pointer-events-none",
            "before:absolute before:inset-0",
            "before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent",
            "before:-translate-x-full before:skew-x-12",
            "hover:before:translate-x-full",
            "before:transition-transform before:duration-700 before:ease-out"
          )}
        />
      )}

      {/* Top glossy highlight */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </motion.div>
  );
}
