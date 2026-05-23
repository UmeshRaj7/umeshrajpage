"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MaskedPortraitProps {
  /** Image shown when masked (e.g., silhouette, masked figure) */
  maskedSrc: string;
  /** Image revealed on hover (e.g., actual portrait) */
  revealedSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** Reveal circle size in pixels (default 120) */
  revealSize?: number;
}

export function MaskedPortrait({
  maskedSrc,
  revealedSrc,
  alt,
  width,
  height,
  className,
  revealSize = 120,
}: MaskedPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: width / 2, y: height / 2 });
  const [isHovering, setIsHovering] = useState(false);
  const [time, setTime] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  // Animate time for fire wave effect
  useAnimationFrame((t) => {
    if (isHovering && !prefersReducedMotion) {
      setTime(t * 0.003);
    }
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || prefersReducedMotion) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => {
    setIsHovering(false);
    setMousePos({ x: width / 2, y: height / 2 });
  };

  // Generate fire wave path
  const generateFireWavePath = () => {
    const cx = mousePos.x;
    const cy = mousePos.y;
    const baseRadius = isHovering ? revealSize : 0;
    const points: string[] = [];
    const segments = 60;

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      // Add wavy distortion that animates
      const wave1 = Math.sin(angle * 8 + time * 2) * 8;
      const wave2 = Math.sin(angle * 12 - time * 3) * 5;
      const wave3 = Math.sin(angle * 4 + time) * 12;
      const noise = wave1 + wave2 + wave3;
      
      const r = baseRadius + (isHovering ? noise : 0);
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      
      points.push(`${x},${y}`);
    }

    return `M ${points[0]} ${points.slice(1).map(p => `L ${p}`).join(' ')} Z`;
  };

  const clipPath = generateFireWavePath();

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden cursor-pointer", className)}
      style={{ width, height }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* SVG definitions for clip path */}
      <svg className="absolute w-0 h-0" aria-hidden>
        <defs>
          <clipPath id="fireRevealClip" clipPathUnits="userSpaceOnUse">
            <motion.path
              d={clipPath}
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovering ? 1 : 0 }}
            />
          </clipPath>
        </defs>
      </svg>

      {/* Base layer: Masked image (always visible) */}
      <Image
        src={maskedSrc}
        alt={`${alt} - masked`}
        width={width}
        height={height}
        className="absolute inset-0 w-full h-full object-cover"
        priority
      />

      {/* Reveal layer: Only visible through fire wave clip */}
      <motion.div
        className="absolute inset-0"
        style={{
          clipPath: `path('${clipPath}')`,
        }}
        animate={{
          opacity: isHovering ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        <Image
          src={revealedSrc}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-full object-cover"
          priority
        />
      </motion.div>

      {/* Fire glow effect around the reveal edge */}
      {isHovering && !prefersReducedMotion && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ mixBlendMode: "screen" }}
        >
          <defs>
            <filter id="fireGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <linearGradient id="fireGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ff0080" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00c6ff" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <motion.path
            d={clipPath}
            fill="none"
            stroke="url(#fireGradient)"
            strokeWidth="4"
            filter="url(#fireGlow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          {/* Inner glow */}
          <motion.path
            d={clipPath}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            opacity="0.6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 0.3 }}
          />
        </svg>
      )}

      {/* Sparks/particles effect */}
      {isHovering && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2 + time;
            const sparkX = mousePos.x + Math.cos(angle) * (revealSize + 20 + Math.sin(time * 2 + i) * 10);
            const sparkY = mousePos.y + Math.sin(angle) * (revealSize + 20 + Math.sin(time * 2 + i) * 10);
            return (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  left: sparkX,
                  top: sparkY,
                  background: i % 2 === 0 ? "#ff6b00" : "#00c6ff",
                  boxShadow: `0 0 6px ${i % 2 === 0 ? "#ff6b00" : "#00c6ff"}`,
                }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Hover instruction */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovering ? 0 : 1, y: isHovering ? 10 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-brand-text-muted px-3 py-1.5 rounded-full border border-brand-border bg-brand-bg/80 backdrop-blur-sm">
          Hover to reveal
        </span>
      </motion.div>
    </div>
  );
}
