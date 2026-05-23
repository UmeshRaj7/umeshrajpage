"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/styles/animations";

// The spatial journey — each section is a room
const SECTIONS = [
  { id: "hero",       label: "Arrival"      },
  { id: "about",      label: "Identity"     },
  { id: "skills",     label: "Architecture" },
  { id: "experience", label: "Journey"      },
  { id: "projects",   label: "Gallery"      },
  { id: "repos",      label: "Workshop"     },
  { id: "writing",    label: "Library"      },
  { id: "personal",   label: "Private"      },
  { id: "contact",    label: "Connect"      },
] as const;

const TRACK_HEIGHT = 200; // px — track height in the viewport center

export function ProgressIndicator() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  // Normalised dot positions [0, 1] derived from actual section offsetTop
  const [dotPositions, setDotPositions] = useState<number[]>(
    SECTIONS.map((_, i) => i / (SECTIONS.length - 1))
  );

  const { scrollYProgress } = useScroll();

  // Fade in after user scrolls past the hero (~6% of page)
  const indicatorOpacity = useTransform(scrollYProgress, [0.04, 0.12], [0, 1]);
  // Fill line grows top→bottom as the page is scrolled
  const fillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Calculate real section positions relative to total scrollable height
  useEffect(() => {
    const calculate = () => {
      const docScrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docScrollHeight <= 0) return;

      const positions = SECTIONS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        return Math.min(el.offsetTop / docScrollHeight, 1);
      });

      setDotPositions(positions);
    };

    calculate();
    // Recalculate on resize (layout reflow)
    window.addEventListener("resize", calculate, { passive: true });
    return () => window.removeEventListener("resize", calculate);
  }, []);

  // Track active section from scroll position
  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.4;

      let active: string = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) active = id;
      }
      setActiveSection(active);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-4 md:left-6 top-1/2 z-40 hidden md:block pointer-events-none"
      style={{
        opacity: indicatorOpacity,
        translateY: "-50%",
      }}
    >
      {/* Track container — fixed height, dots absolute inside */}
      <div
        className="relative flex flex-col items-center"
        style={{ width: "2px", height: `${TRACK_HEIGHT}px` }}
      >
        {/* Background track */}
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: "var(--brand-border)" }}
        />

        {/* Progress fill — scales from top on scroll */}
        <motion.div
          className="absolute top-0 left-0 w-full rounded-full origin-top"
          style={{
            height: "100%",
            scaleY: fillScaleY,
            background:
              "linear-gradient(to bottom, rgba(0,198,255,0.5) 0%, rgba(0,198,255,0.15) 100%)",
          }}
        />

        {/* Section dots */}
        {SECTIONS.map((section, i) => {
          const isActive = section.id === activeSection;
          const isHovered = hoveredSection === section.id;
          const topPx = dotPositions[i] * TRACK_HEIGHT;

          return (
            <button
              key={section.id}
              className="absolute pointer-events-auto group"
              style={{
                top: `${topPx}px`,
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
              onClick={() => {
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseEnter={() => setHoveredSection(section.id)}
              onMouseLeave={() => setHoveredSection(null)}
              aria-label={`Navigate to ${section.label}`}
              tabIndex={-1}
            >
              {/* Dot */}
              <motion.div
                className={cn(
                  "rounded-full transition-colors duration-300",
                  isActive
                    ? "bg-brand-accent"
                    : "bg-brand-border group-hover:bg-brand-text-muted"
                )}
                animate={{
                  width:  isActive ? 6 : 4,
                  height: isActive ? 6 : 4,
                }}
                transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
              />

              {/* Section label — shown on hover or when active */}
              <motion.span
                className="absolute left-4 top-1/2 -translate-y-1/2 label-mono whitespace-nowrap pointer-events-none"
                style={{ color: "var(--brand-text-muted)" }}
                animate={{
                  opacity: isHovered || isActive ? (isActive ? 0.55 : 0.7) : 0,
                  x:       isHovered || isActive ? 0 : -4,
                }}
                transition={{ duration: 0.18 }}
              >
                {section.label}
              </motion.span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
