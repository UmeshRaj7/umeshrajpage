"use client";

import { useRef, useEffect } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/data/profile";
import { Scene } from "@/components/three/Scene";
import { TextScramble } from "@/components/shared/TextScramble";
import { MaskedPortrait } from "@/components/shared/MaskedPortrait";
import { EASE_CINEMATIC, EASE_SMOOTH } from "@/styles/animations";

// Name split for cinematic stacked typography
const NAME_LINES = ["UMESH", "RAJ", "REDDY"] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // ── Scroll-driven content exit ──────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentScale   = useTransform(scrollYProgress, [0, 0.6], [1, 0.96]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.3]);
  // No blur on scroll - keeps content sharp
  const bgY            = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgOpacity      = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // ── Cursor MotionValues → spring-smoothed ──────────────────────
  const rawGlowX = useMotionValue(0);
  const rawGlowY = useMotionValue(0);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);

  // Orbs: very soft spring (slow, dreamy drift)
  const glowX = useSpring(rawGlowX, { stiffness: 22, damping: 38 });
  const glowY = useSpring(rawGlowY, { stiffness: 22, damping: 38 });
  // Name tilt: slightly snappier spring (feels responsive but weighted)
  const tiltX = useSpring(rawTiltX, { stiffness: 55, damping: 28 });
  const tiltY = useSpring(rawTiltY, { stiffness: 55, damping: 28 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const update = (e: MouseEvent) => {
      // Normalise to [-1, 1]: nx left→right, ny bottom→top
      const nx =  (e.clientX / window.innerWidth)  * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      rawGlowX.set(nx * 22);
      rawGlowY.set(ny * 15);
      rawTiltX.set(-ny * 2.5); // rotateX: looking up tilts forward
      rawTiltY.set( nx * 3);   // rotateY: mouse right tilts right
    };
    window.addEventListener("mousemove", update, { passive: true });
    return () => window.removeEventListener("mousemove", update);
  }, [prefersReducedMotion, rawGlowX, rawGlowY, rawTiltX, rawTiltY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-dvh overflow-hidden"
    >
      {/* ── Background: deep atmosphere ──────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          y:       prefersReducedMotion ? 0 : bgY,
          opacity: prefersReducedMotion ? 1 : bgOpacity,
        }}
      >
        {/* Three.js particle depth field */}
        <Scene className="absolute inset-0 opacity-45" />

        {/* Cyan orb — upper-left quadrant, very large, slow */}
        <motion.div
          className="absolute rounded-full"
          style={{
            top:    "-10%",
            left:   "-20%",
            width:  "75vw",
            height: "75vw",
            translateX: glowX,
            translateY: glowY,
          }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 4, ease: EASE_CINEMATIC, delay: 0.2 }}
        >
          <div className="w-full h-full ambient-glow-cyan" />
        </motion.div>

        {/* Violet orb — lower-right, slower response */}
        <motion.div
          className="absolute rounded-full"
          style={{
            bottom: "-15%",
            right:  "-15%",
            width:  "60vw",
            height: "60vw",
            translateX: glowX,
            translateY: glowY,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.85, scale: 1 }}
          transition={{ duration: 5, ease: EASE_CINEMATIC, delay: 0.5 }}
        >
          <div className="w-full h-full ambient-glow-violet" />
        </motion.div>

        {/* Bottom dissolve — blends seamlessly into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 0%, var(--brand-bg) 100%)" }}
        />
      </motion.div>

      {/* ── Content: left-anchored, lower-third composition ──────── */}
      <motion.div
        className="relative z-10 flex flex-col min-h-dvh"
        style={
          prefersReducedMotion
            ? {}
            : { scale: contentScale, opacity: contentOpacity }
        }
      >
        {/* Upper breathing room — intentional empty space */}
        <div className="flex-1" style={{ minHeight: "18vh" }} />

        {/* ── Name + meta ──────────────────────────────────────── */}
        <div
          className="pb-20 md:pb-24"
          style={{ paddingInlineStart: "clamp(1.5rem, 8vw, 9rem)" }}
        >
          {/* 3D perspective container for name tilt */}
          <div style={{ perspective: "1400px" }}>
            <motion.div
              className="mb-6 md:mb-8"
              style={prefersReducedMotion ? {} : { rotateX: tiltX, rotateY: tiltY }}
            >
              <h1
                className="font-display font-bold select-none"
                style={{
                  fontSize:      "clamp(2.5rem, 11vw, 9rem)",
                  lineHeight:    0.9,
                  letterSpacing: "-0.03em",
                  color: "var(--brand-text)",
                  textShadow: "0 0 80px rgba(0, 198, 255, 0.3), 0 0 120px rgba(121, 40, 202, 0.2)",
                }}
              >
                {NAME_LINES.map((name, i) => (
                  <span key={name} className="block">
                    <TextScramble
                      text={name}
                      delay={800 + i * 600} // Staggered: 0.8s, 1.4s, 2.0s
                      duration={1200}
                      className="font-display font-bold"
                    />
                  </span>
                ))}
              </h1>
            </motion.div>
          </div>

          {/* Role title — appears after 0.8s hold following name reveal */}
          <motion.p
            className="label-mono text-brand-text-secondary mb-10"
            style={{ letterSpacing: "0.18em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.9,
              ease:     EASE_SMOOTH,
              // name line 3 ends at ~2.4s; hold 0.8s = 3.2s
              delay: prefersReducedMotion ? 0.3 : 3.2,
            }}
          >
            {profile.title.replace("&", "·")}
          </motion.p>

          {/* Single CTA */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease:     EASE_CINEMATIC,
              delay:    prefersReducedMotion ? 0.5 : 4.2,
            }}
          >
            <HeroCTA href="#contact">Get in Touch</HeroCTA>
          </motion.div>
        </div>

        {/* ── Mobile portrait — stacked below CTA, hidden on desktop ── */}
        <motion.div
          className="flex lg:hidden justify-center pb-10 pt-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: EASE_CINEMATIC,
            delay: prefersReducedMotion ? 0.6 : 4.4,
          }}
        >
          <MaskedPortrait
            maskedSrc="/images/portrait-masked.png"
            revealedSrc="/images/revealed-croppeddd.png"
            alt="Umesh Raj"
            width={220}
            height={280}
            revealSize={90}
            className="rounded-2xl"
          />
        </motion.div>

        {/* Lower breathing room */}
        <div style={{ flexShrink: 0, height: "clamp(2rem, 4vh, 5rem)" }} />
      </motion.div>

      {/* ── Masked Portrait — right side with hover reveal ───────── */}
      <motion.div
        className="hidden lg:block absolute top-[58%] right-[5%] z-20"
        initial={{ opacity: 0, x: 60, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: EASE_CINEMATIC,
          delay: prefersReducedMotion ? 0.5 : 3.8,
        }}
        style={{
          translateX: prefersReducedMotion ? 0 : glowX,
          translateY: prefersReducedMotion ? "-50%" : glowY,
          marginTop: "-380px",
        }}
      >
        <MaskedPortrait
          maskedSrc="/images/portrait-masked.png"
          revealedSrc="/images/revealed-croppeddd.png"
          alt="Umesh Raj"
          width={380}
          height={480}
          revealSize={100}
          className="rounded-2xl"
        />
      </motion.div>

      {/* ── Scroll indicator: right edge, vertical ───────────────── */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 right-8 md:right-12 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          ease:     EASE_SMOOTH,
          delay:    prefersReducedMotion ? 0.7 : 5.2,
        }}
      >
        <motion.div
          className="w-px bg-linear-to-b from-transparent via-brand-text-muted to-transparent"
          style={{ height: "3rem" }}
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <span
          className="label-mono text-brand-text-muted"
          style={{ writingMode: "vertical-lr" }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────
   HeroCTA — minimal arrow-circle button
───────────────────────────────────────────────────────────────── */

interface HeroCtaProps {
  href: string;
  children: ReactNode;
}

function HeroCTA({ href, children }: HeroCtaProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-4",
        "text-sm font-medium tracking-[0.12em] uppercase",
        "text-brand-text-secondary hover:text-brand-text",
        "transition-colors duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      )}
    >
      {/* Arrow circle */}
      <span
        className={cn(
          "relative flex items-center justify-center shrink-0",
          "w-12 h-12 rounded-full",
          "border border-brand-border",
          "bg-[rgba(0,198,255,0.03)]",
          "group-hover:border-[rgba(0,198,255,0.4)]",
          "group-hover:bg-[rgba(0,198,255,0.08)]",
          "transition-all duration-300"
        )}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="group-hover:translate-x-0.5 transition-transform duration-300"
        >
          <path
            d="M3 7H11M8 4L11 7L8 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{children}</span>
    </a>
  );
}
