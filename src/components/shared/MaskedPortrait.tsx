"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useAnimationFrame, useInView } from "framer-motion";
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

  // ── Mobile auto-reveal ─────────────────────────────────────────
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches
  );
  const [mobileRevealProgress, setMobileRevealProgress] = useState(0);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!isMobile || !isInView || prefersReducedMotion) return;
    const duration = 1800;
    const start = performance.now();
    let raf: number;
    const animate = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      // easeInOutCubic
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setMobileRevealProgress(eased);
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [isMobile, isInView, prefersReducedMotion]);

  // Animate time — desktop hover fire + mobile burn edge
  useAnimationFrame((t) => {
    const mobileActive = isMobile && mobileRevealProgress > 0 && mobileRevealProgress < 1;
    if ((isHovering || mobileActive) && !prefersReducedMotion) {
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

  // Generate fire wave path (desktop hover only)
  const generateFireWavePath = () => {
    const cx = mousePos.x;
    const cy = mousePos.y;
    const baseRadius = isHovering ? revealSize : 0;
    const points: string[] = [];
    const segments = 60;

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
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

  // Wavy burn clip path for mobile — mask burns from bottom to top
  const generateMobileBurnClipPath = () => {
    if (mobileRevealProgress <= 0) return `M 0,0 L ${width},0 L ${width},${height} L 0,${height} Z`;
    if (mobileRevealProgress >= 1) return `M 0,0 L 0,0 Z`;
    const burnY = height * (1 - mobileRevealProgress);
    const segments = 40;
    const pts: string[] = [];
    // Wavy edge from right to left at burnY
    for (let i = segments; i >= 0; i--) {
      const x = (i / segments) * width;
      const wave = Math.sin(i * 1.2 + time * 4) * 8 + Math.sin(i * 2.3 - time * 3) * 4;
      pts.push(`${x},${Math.max(0, burnY + wave)}`);
    }
    return `M 0,0 L ${width},0 L ${width},${burnY} ${pts.map(p => `L ${p}`).join(' ')} Z`;
  };

  const clipPath = generateFireWavePath();
  const mobileBurnClipPath = isMobile ? generateMobileBurnClipPath() : '';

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

      {/* Base layer — desktop: masked | mobile: real portrait always visible */}
      <Image
        src={isMobile ? revealedSrc : maskedSrc}
        alt={isMobile ? alt : `${alt} - masked`}
        width={width}
        height={height}
        className="absolute inset-0 w-full h-full object-cover"
        priority
      />

      {/* Effect layer — desktop: fire reveal | mobile: mask burns away */}
      <motion.div
        className="absolute inset-0"
        style={{
          clipPath: isMobile ? `path('${mobileBurnClipPath}')` : `path('${clipPath}')`,
        }}
        animate={{
          opacity: isMobile ? 1 : (isHovering ? 1 : 0),
        }}
        transition={{ duration: isMobile ? 0 : 0.2 }}
      >
        <Image
          src={isMobile ? maskedSrc : revealedSrc}
          alt={isMobile ? `${alt} - masked` : alt}
          width={width}
          height={height}
          className="w-full h-full object-cover"
          priority
        />
      </motion.div>

      {/* Mobile burn glow — fire edge that follows the burn line upward */}
      {isMobile && mobileRevealProgress > 0.01 && mobileRevealProgress < 0.98 && (
        <div
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            top: `${(1 - mobileRevealProgress) * 100}%`,
            height: '32px',
            transform: 'translateY(-50%)',
            background: 'linear-gradient(to bottom, transparent, rgba(255,120,0,0.65), rgba(255,50,0,0.5), transparent)',
            filter: 'blur(6px)',
          }}
        />
      )}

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

      {/* Hover instruction — desktop only */}
      {!isMobile && (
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
      )}
    </div>
  );
}
