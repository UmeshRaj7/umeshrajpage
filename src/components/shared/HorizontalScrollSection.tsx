"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SlideItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  kanji?: string;
}

interface HorizontalScrollSectionProps {
  slides: SlideItem[];
  className?: string;
}

export function HorizontalScrollSection({
  slides,
  className,
}: HorizontalScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to horizontal translation
  // 0% scroll = 0% translate, 100% scroll = -(slides-1)*100vw
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `${-(slides.length - 1) * 100}vw`]
  );

  // Create chromatic aberration intensity based on scroll velocity
  // This creates the "fire/glitch" effect during transitions

  return (
    <section
      ref={containerRef}
      className={cn("relative", className)}
      // Height = number of slides * 100vh (for scroll distance)
      style={{ height: `${slides.length * 100}vh` }}
    >
      {/* Sticky container that holds horizontal scroll */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          className="flex h-full"
          style={{ x: prefersReducedMotion ? 0 : x }}
        >
          {slides.map((slide, index) => (
            <SlidePanel
              key={slide.id}
              slide={slide}
              index={index}
              totalSlides={slides.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </motion.div>

        {/* Progress indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((slide, index) => (
            <SlideIndicator
              key={slide.id}
              index={index}
              totalSlides={slides.length}
              scrollYProgress={scrollYProgress}
              color={slide.accentColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SlidePanel({
  slide,
  index,
  totalSlides,
  scrollYProgress,
}: {
  slide: SlideItem;
  index: number;
  totalSlides: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const prefersReducedMotion = useReducedMotion();

  // Calculate when this slide is transitioning
  const slideStart = index / totalSlides;
  const slideEnd = (index + 1) / totalSlides;
  const transitionPoint = slideEnd - 0.1; // Last 10% is transition zone

  // Chromatic aberration during transition
  const chromaticOffset = useTransform(
    scrollYProgress,
    [transitionPoint, slideEnd],
    [0, 15]
  );

  // Glitch/fire effect opacity
  const glitchOpacity = useTransform(
    scrollYProgress,
    [transitionPoint, slideEnd - 0.05, slideEnd],
    [0, 0.8, 0]
  );

  // Image scale during transition
  const imageScale = useTransform(
    scrollYProgress,
    [slideStart, transitionPoint, slideEnd],
    [1, 1, 1.1]
  );

  // Negative chromatic offset for blue channel (must be unconditional)
  const chromaticOffsetNeg = useTransform(chromaticOffset, (v) => -v);

  return (
    <div
      className="relative flex-shrink-0 w-screen h-full flex items-center"
      style={{ background: "var(--brand-bg)" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(${slide.accentColor}40 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Content grid */}
      <div className="relative z-10 w-full h-full grid grid-cols-1 lg:grid-cols-2 items-center px-8 md:px-16 lg:px-24">
        {/* Text content */}
        <div className="flex flex-col gap-6 max-w-xl">
          {/* Chapter indicator */}
          <div className="flex items-center gap-4">
            {slide.kanji && (
              <span
                className="text-4xl font-serif"
                style={{ color: slide.accentColor }}
              >
                {slide.kanji}
              </span>
            )}
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-text-muted">
              Chapter {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-6xl md:text-8xl font-display font-bold tracking-tight"
            style={{ color: "var(--brand-text)" }}
          >
            {slide.title}
          </h2>

          {/* Subtitle */}
          <p
            className="font-mono text-sm tracking-[0.15em] uppercase"
            style={{ color: slide.accentColor }}
          >
            {slide.subtitle}
          </p>

          {/* Description */}
          <p className="text-brand-text-secondary leading-relaxed max-w-md">
            {slide.description}
          </p>
        </div>

        {/* Image with chromatic aberration effect */}
        <div className="relative flex items-center justify-center h-full">
          {/* Main image */}
          <motion.div
            className="relative w-full max-w-lg aspect-[3/4]"
            style={{ scale: prefersReducedMotion ? 1 : imageScale }}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-contain"
              priority={index === 0}
            />

            {/* Chromatic aberration layers (RGB split effect) */}
            {!prefersReducedMotion && (
              <>
                {/* Red channel offset */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    x: chromaticOffset,
                    mixBlendMode: "screen",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    className="object-contain opacity-50"
                    style={{ filter: "url(#redChannel)" }}
                    aria-hidden
                  />
                </motion.div>

                {/* Blue channel offset */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    x: chromaticOffsetNeg,
                    mixBlendMode: "screen",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    className="object-contain opacity-50"
                    style={{ filter: "url(#blueChannel)" }}
                    aria-hidden
                  />
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Fire/glitch overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: prefersReducedMotion ? 0 : glitchOpacity,
              background: `radial-gradient(ellipse at center, ${slide.accentColor}30 0%, transparent 70%)`,
              filter: "blur(40px)",
            }}
          />
        </div>
      </div>

      {/* Large background text */}
      <div
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none"
        style={{ height: "30vh" }}
      >
        <span
          className="absolute bottom-0 left-8 font-display font-bold leading-none"
          style={{
            fontSize: "clamp(8rem, 25vw, 20rem)",
            color: `${slide.accentColor}08`,
          }}
        >
          {slide.title}
        </span>
      </div>

      {/* SVG filters for chromatic aberration */}
      <svg className="absolute w-0 h-0" aria-hidden>
        <defs>
          <filter id="redChannel">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="blueChannel">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function SlideIndicator({
  index,
  totalSlides,
  scrollYProgress,
  color,
}: {
  index: number;
  totalSlides: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  color: string;
}) {
  const slideStart = index / totalSlides;
  const slideEnd = (index + 1) / totalSlides;

  const isActive = useTransform(scrollYProgress, (v) => v >= slideStart && v < slideEnd);
  const scale = useTransform(isActive, (active) => (active ? 1.5 : 1));
  const opacity = useTransform(isActive, (active) => (active ? 1 : 0.3));

  return (
    <motion.div
      className="w-2 h-2 rounded-full"
      style={{
        backgroundColor: color,
        scale,
        opacity,
      }}
      transition={{ duration: 0.3 }}
    />
  );
}
