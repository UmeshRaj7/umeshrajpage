"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { GradientText } from "@/components/shared/GradientText";
import { GlossyCard } from "@/components/shared/GlossyCard";
import { skillGroups } from "@/data/skills";
import { EASE_CINEMATIC } from "@/styles/animations";
import type { SkillGroup, SkillLevel } from "@/types";

// Per-domain color palette — futuristic + distinct
const domainColors: Record<string, { accent: string; bg: string }> = {
  "Mobile":                   { accent: "#00C6FF", bg: "rgba(0,198,255,0.05)" },
  "Backend":                  { accent: "#00E5AA", bg: "rgba(0,229,170,0.05)" },
  "Web":                      { accent: "#6366f1", bg: "rgba(99,102,241,0.05)" },
  "AI & Automation":          { accent: "#7928CA", bg: "rgba(121,40,202,0.06)" },
  "Data & Infra":             { accent: "#f59e0b", bg: "rgba(245,158,11,0.05)" },
  "Architecture & Leadership":{ accent: "#ec4899", bg: "rgba(236,72,153,0.05)" },
};

const fallbackColor = { accent: "#00C6FF", bg: "rgba(0,198,255,0.05)" };

function SkillDomainCard({ group, index }: { group: SkillGroup; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px 0px" });
  const [hovered, setHovered] = useState(false);

  const { accent, bg } = domainColors[group.category] ?? fallbackColor;
  const core = group.skills.filter((s) => s.level === "core");
  const other = group.skills.filter((s) => s.level !== "core");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden transition-all duration-500 cursor-default"
      style={{
        border: `1px solid ${hovered ? `${accent}40` : "var(--brand-border)"}`,
        background: hovered ? bg : "var(--brand-surface)",
        boxShadow: hovered ? `0 0 50px -12px ${accent}55` : "none",
      }}
    >
      {/* Top accent bar — draws in on scroll */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, ease: EASE_CINEMATIC, delay: index * 0.07 + 0.25 }}
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)`, transformOrigin: "left" }}
      />

      <div className="p-6 md:p-7 flex flex-col gap-5">
        {/* Card header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {group.icon && (
              <span className="text-xl leading-none" aria-hidden="true">
                {group.icon}
              </span>
            )}
            <div>
              <h3 className="heading-sm text-brand-text leading-none mb-1">
                {group.category}
              </h3>
              <p
                className="font-mono text-[0.58rem] tracking-[0.16em] uppercase"
                style={{ color: `${accent}99` }}
              >
                {group.skills.length} skills · {core.length} core
              </p>
            </div>
          </div>

          {/* Core count ring */}
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-sm font-bold shrink-0 transition-all duration-500"
            style={{
              background: hovered ? `${accent}20` : `${accent}0d`,
              color: accent,
              boxShadow: hovered ? `0 0 16px -4px ${accent}` : "none",
            }}
          >
            {core.length}
          </div>
        </div>

        {/* Density bar — visual signature of depth */}
        <div className="flex gap-0.5 h-1 rounded-full overflow-hidden">
          {group.skills.map((s) => (
            <motion.div
              key={s.name}
              className="flex-1 rounded-full transition-opacity duration-500"
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.4, ease: EASE_CINEMATIC, delay: index * 0.07 + 0.4 + group.skills.indexOf(s) * 0.03 }}
              style={{
                transformOrigin: "bottom",
                background: s.level === "core" ? accent : s.level === "proficient" ? `${accent}60` : `${accent}25`,
              }}
            />
          ))}
        </div>

        {/* Core skills */}
        {core.length > 0 && (
          <div>
            <p className="font-mono text-[0.58rem] tracking-[0.14em] uppercase text-brand-text-muted mb-2.5">
              Core
            </p>
            <div className="flex flex-wrap gap-2">
              {core.map((skill) => (
                <motion.span
                  key={skill.name}
                  whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-300"
                  style={{
                    background: `${accent}18`,
                    color: hovered ? accent : "var(--brand-text)",
                    border: `1px solid ${accent}30`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300"
                    style={{
                      background: accent,
                      boxShadow: hovered ? `0 0 6px ${accent}` : "none",
                    }}
                  />
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {/* Proficient + familiar */}
        {other.length > 0 && (
          <div>
            <p className="font-mono text-[0.58rem] tracking-[0.14em] uppercase text-brand-text-muted mb-2.5">
              Also
            </p>
            <div className="flex flex-wrap gap-1.5">
              {other.map((skill) => (
                <span
                  key={skill.name}
                  className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-brand-text-secondary transition-colors duration-300"
                  style={{ border: "1px solid var(--brand-border)" }}
                >
                  <span
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{
                      background:
                        skill.level === "proficient" ? `${accent}80` : `${accent}35`,
                    }}
                  />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section 
      id="skills" 
      className="entry-architecture section-padding relative section-gradient-skills"
    >
      <div className="section-container">
        {/* Section Number */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          className="mb-4"
        >
          <span 
            className="font-mono text-7xl font-bold select-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1px rgba(16, 185, 129, 0.4)",
            }}
          >
            02
          </span>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.1 }}
          className="mb-4"
        >
          <SectionLabel>Strengths</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="mb-14"
        >
          <h2 className="heading-lg text-brand-text max-w-2xl">
            A wide range of tools,{" "}
            <GradientText>deeply understood.</GradientText>
          </h2>
        </motion.div>

        {/* Ecosystem grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, i) => (
            <SkillDomainCard key={group.category} group={group} index={i} />
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.3 }}
          className="mt-8 flex items-center gap-6 flex-wrap"
        >
          <span className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-brand-text-muted">
            Density bar
          </span>
          {(["core", "proficient", "familiar"] as SkillLevel[]).map((level) => (
            <span key={level} className="flex items-center gap-2 font-mono text-[0.65rem] tracking-wide text-brand-text-muted">
              <span
                className="w-3 h-1 rounded-full"
                style={{
                  background:
                    level === "core"
                      ? "#00C6FF"
                      : level === "proficient"
                      ? "#00C6FF60"
                      : "#00C6FF25",
                }}
              />
              {level}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
