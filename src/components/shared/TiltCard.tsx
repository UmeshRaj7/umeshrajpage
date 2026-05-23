"use client";

import { useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  tiltDegree?: number;
  glareOpacity?: number;
  accentColor?: string;
}

export function TiltCard({
  children,
  className,
  style,
  tiltDegree = 8,
  glareOpacity = 0.15,
  accentColor = "0, 198, 255",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Tilt calculations
    const tiltX = (y - 0.5) * tiltDegree * 2;
    const tiltY = (x - 0.5) * -tiltDegree * 2;

    setTilt({ x: tiltX, y: tiltY });
    setGlare({ x: x * 100, y: y * 100, opacity: glareOpacity });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-xl",
        "bg-[var(--brand-surface)] border border-[var(--brand-border)]",
        "transition-shadow duration-300",
        className
      )}
      style={{
        perspective: "1000px",
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: isHovered ? 1.02 : 1,
        boxShadow: isHovered
          ? `0 25px 50px -12px rgba(${accentColor}, 0.25), 0 0 0 1px rgba(${accentColor}, 0.3)`
          : "0 0 0 0 transparent",
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
    >
      {/* Glare effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10"
        animate={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}) 0%, transparent 60%)`,
        }}
        transition={{ duration: 0.1 }}
      />

      {/* Border glow on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-xl"
        animate={{
          opacity: isHovered ? 1 : 0,
        }}
        style={{
          background: `linear-gradient(135deg, rgba(${accentColor}, 0.1) 0%, transparent 50%, rgba(${accentColor}, 0.05) 100%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}
