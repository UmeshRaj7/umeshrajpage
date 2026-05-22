"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMousePosition } from "@/hooks/useMousePosition";
import { profile } from "@/data/profile";
import { GradientText } from "@/components/shared/GradientText";
import { GridBackground } from "@/components/shared/GridBackground";
import { Tag } from "@/components/shared/Tag";
import { Scene } from "@/components/three/Scene";
import {
  EASE_CINEMATIC,
  staggerContainerSlow,
  staggerItem,
} from "@/styles/animations";

// Identity roles shown as premium tags
const identityRoles = [
  "Technical Architect",
  "AI-First Engineer",
  "Product Builder",
  "Team Leader",
] as const;

// Headline text for cinematic word-by-word reveal
const headlineLines = [
  { text: "I build systems", highlight: false },
  { text: "that think ahead", highlight: false },
  { text: "and move fast.", highlight: true },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const mouse = useMousePosition();

  // Parallax on scroll for depth
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Subtle cursor-aware parallax for glow orbs
  const glowX = prefersReducedMotion ? 0 : mouse.normalised.x * 15;
  const glowY = prefersReducedMotion ? 0 : mouse.normalised.y * 10;

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-dvh flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden"
    >
      {/* ─── Background layers ─────────────────────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{ y: prefersReducedMotion ? 0 : yBg, opacity: prefersReducedMotion ? 1 : opacityBg }}
      >
        <GridBackground className="absolute inset-0" fadeBottom fadeTop={false} />
        <Scene className="absolute inset-0" />

        {/* Primary ambient glow — cursor-reactive */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
          style={{
            x: "-50%",
            y: "-50%",
            translateX: glowX,
            translateY: glowY,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_CINEMATIC, delay: 0.3 }}
        >
          <div className="w-full h-full ambient-glow-cyan" />
        </motion.div>

        {/* Secondary violet glow — offset, slower cursor response */}
        <motion.div
          className="absolute top-[35%] left-[60%] w-[500px] h-[350px] rounded-full pointer-events-none"
          style={{
            x: "-50%",
            y: "-50%",
            translateX: glowX * 0.5,
            translateY: glowY * 0.5,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 2.2, ease: EASE_CINEMATIC, delay: 0.6 }}
        >
          <div className="w-full h-full ambient-glow-violet" />
        </motion.div>
      </motion.div>

      {/* ─── Hero content ──────────────────────────────────────── */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center"
        variants={staggerContainerSlow}
        initial="hidden"
        animate="visible"
      >
        {/* Status indicator */}
        <motion.div variants={staggerItem} className="mb-6">
          <StatusIndicator available={profile.available} />
        </motion.div>

        {/* Identity role tags */}
        <motion.div
          variants={staggerItem}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {identityRoles.map((role) => (
            <Tag key={role} variant="accent" size="sm">
              {role}
            </Tag>
          ))}
        </motion.div>

        {/* Cinematic headline */}
        <motion.h1
          className="heading-xl text-[var(--brand-text)] mb-6"
          variants={staggerItem}
        >
          {headlineLines.map((line, i) => (
            <span key={i} className="block">
              {line.highlight ? (
                <GradientText>{line.text}</GradientText>
              ) : (
                line.text
              )}
            </span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-[var(--brand-text-secondary)] max-w-2xl leading-relaxed mb-10"
        >
          {profile.tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={staggerItem}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          <HeroButton href="#projects" variant="primary">
            View Projects
          </HeroButton>
          <HeroButton href="#contact" variant="outline">
            Get in Touch
          </HeroButton>
        </motion.div>
      </motion.div>

      {/* ─── Scroll indicator ──────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8, ease: EASE_CINEMATIC }}
      >
        <span className="label-mono text-[var(--brand-text-muted)]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[var(--brand-text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────────────────────────── */

interface StatusIndicatorProps {
  available: boolean;
}

function StatusIndicator({ available }: StatusIndicatorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium tracking-wide",
        "bg-[rgba(0,198,255,0.04)] border-[rgba(0,198,255,0.15)]",
        "text-[var(--brand-accent)]"
      )}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-75",
            available ? "bg-[var(--brand-accent)] animate-ping" : "bg-[var(--brand-text-muted)]"
          )}
        />
        <span
          className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            available ? "bg-[var(--brand-accent)]" : "bg-[var(--brand-text-muted)]"
          )}
        />
      </span>
      {available ? "Available for opportunities" : "Currently engaged"}
    </div>
  );
}

interface HeroButtonProps {
  children: React.ReactNode;
  href: string;
  variant: "primary" | "outline";
}

function HeroButton({ children, href, variant }: HeroButtonProps) {
  const baseClasses =
    "relative px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden";

  const variantClasses =
    variant === "primary"
      ? "bg-[var(--brand-accent)] text-[var(--brand-bg)] hover:shadow-[0_0_32px_rgba(0,198,255,0.35)] hover:scale-[1.03] active:scale-[0.98]"
      : "border border-[var(--brand-border)] text-[var(--brand-text-secondary)] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] hover:bg-[rgba(0,198,255,0.04)] active:scale-[0.98]";

  return (
    <motion.a
      href={href}
      className={cn(baseClasses, variantClasses)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: EASE_CINEMATIC }}
    >
      {variant === "primary" && (
        <span
          className="absolute inset-0 shimmer-effect pointer-events-none"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}
