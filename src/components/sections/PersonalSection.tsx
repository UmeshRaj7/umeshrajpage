"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalItems } from "@/data/personal";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { EASE_CINEMATIC } from "@/styles/animations";
import type { PersonalItem } from "@/types";

const categoryAccent: Record<string, string> = {
  Travels: "#00C6FF",
  Cinema: "#7928CA",
  Sports: "#00E5AA",
  "Curious About": "#f59e0b",
  "Building Toward": "#ec4899",
};

const categoryIndex: Record<string, string> = {
  Travels: "01 — WORLD",
  Cinema: "02 — CINEMA",
  Sports: "03 — BODY",
  "Curious About": "04 — MIND",
  "Building Toward": "05 — FUTURE",
};

const categoryGhost: Record<string, string> = {
  Travels: "I",
  Cinema: "II",
  Sports: "III",
  "Curious About": "IV",
  "Building Toward": "V",
};

function FacetBlock({ item, index }: { item: PersonalItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const accent = categoryAccent[item.category] ?? "#00C6FF";
  const label = categoryIndex[item.category] ?? `0${index + 1}`;
  const ghost = categoryGhost[item.category] ?? String(index + 1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: EASE_CINEMATIC, delay: index * 0.08 }}
      className="relative group overflow-hidden rounded-sm border border-[var(--brand-border)] bg-[var(--brand-surface)] p-8"
    >
      {/* Ghost roman numeral */}
      <span
        className="pointer-events-none absolute -right-2 -top-4 select-none text-[7rem] font-black leading-none transition-opacity duration-700"
        style={{ color: accent, opacity: 0.04 }}
        aria-hidden="true"
      >
        {ghost}
      </span>

      {/* Draw-in top accent bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.65, ease: EASE_CINEMATIC, delay: index * 0.08 + 0.18 }}
        className="absolute left-0 top-0 h-[2px] w-full origin-left"
        style={{ background: `linear-gradient(to right, ${accent}, transparent)` }}
      />

      {/* Mono label */}
      <p className="label-mono mb-4" style={{ color: accent }}>
        {label}
      </p>

      {/* Category heading */}
      <h3 className="heading-md mb-6 text-[var(--brand-text)] transition-colors duration-300 group-hover:text-[var(--brand-accent)]">
        {item.category}
      </h3>

      {/* Items */}
      <ul className="flex flex-col gap-3">
        {item.items.map((point, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.5,
              ease: EASE_CINEMATIC,
              delay: index * 0.08 + 0.32 + i * 0.07,
            }}
            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--brand-text-secondary)]"
          >
            <span
              className="mt-[9px] h-[1px] w-[6px] shrink-0"
              style={{ background: accent, opacity: 0.55 }}
              aria-hidden="true"
            />
            {point}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function PersonalSection() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section
      id="personal"
      className="entry-private section-breath-lg relative section-gradient-personal"
    >
      <div className="section-container">
        {/* Header */}
        <div ref={headRef} className="mb-16">
          {/* Section Number — scales from center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
            className="mb-4 text-center"
          >
            <span 
              className="font-mono text-7xl font-bold select-none"
              style={{ 
                color: "transparent",
                WebkitTextStroke: "1px rgba(20, 184, 166, 0.4)",
              }}
            >
              07
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={headInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: 0.1 }}
            className="mb-4 text-center"
          >
            <SectionLabel>Outside the Code</SectionLabel>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={headInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.75, ease: EASE_CINEMATIC, delay: 0.15 }}
            className="heading-lg max-w-2xl mx-auto text-center text-[var(--brand-text)]"
          >
            Engineering is what I do.{" "}
            <span className="text-gradient-primary">Curiosity is who I am.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={headInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC, delay: 0.2 }}
            className="mt-4 max-w-xl mx-auto text-center leading-relaxed text-[var(--brand-text-secondary)]"
          >
            A few things that live outside the terminal — and shape how I think
            inside it.
          </motion.p>
        </div>

        {/* Facet grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {personalItems.map((item, i) => (
            <FacetBlock key={item.category} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
