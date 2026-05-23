"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GlowVariant = "cyan" | "violet" | "emerald" | "amber" | "none";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: GlowVariant;
  /** Enable hover lift + scale */
  hover?: boolean;
  /** Render as a different element */
  as?: React.ElementType;
}

const glowColors: Record<GlowVariant, { border: string; shadow: string; rgb: string }> = {
  cyan: { 
    border: "rgba(0,198,255,0.4)", 
    shadow: "rgba(0,198,255,0.15)",
    rgb: "0, 198, 255"
  },
  violet: { 
    border: "rgba(121,40,202,0.4)", 
    shadow: "rgba(121,40,202,0.15)",
    rgb: "121, 40, 202"
  },
  emerald: { 
    border: "rgba(16,185,129,0.4)", 
    shadow: "rgba(16,185,129,0.15)",
    rgb: "16, 185, 129"
  },
  amber: { 
    border: "rgba(245,158,11,0.4)", 
    shadow: "rgba(245,158,11,0.15)",
    rgb: "245, 158, 11"
  },
  none: { border: "transparent", shadow: "transparent", rgb: "255,255,255" },
};

export function GlowCard({
  children,
  className,
  glow = "cyan",
  hover = true,
  as: Tag = "div",
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const colors = glowColors[glow];
  const MotionTag = motion.create(Tag as "div");

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || !hover) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <MotionTag
      ref={ref}
      whileHover={hover ? { y: -6, scale: 1.015 } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "glass-card rounded-2xl transition-all duration-400 relative overflow-hidden",
        className
      )}
      style={{
        borderColor: isHovered ? colors.border : "var(--brand-border)",
        boxShadow: isHovered 
          ? `0 0 40px ${colors.shadow}, 0 20px 40px -20px ${colors.shadow}`
          : "none",
      }}
    >
      {/* Mouse-follow glow */}
      {hover && glow !== "none" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(${colors.rgb}, 0.08), transparent 40%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </MotionTag>
  );
}
