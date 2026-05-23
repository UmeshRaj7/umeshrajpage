"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { GradientText } from "@/components/shared/GradientText";
import { Tag } from "@/components/shared/Tag";
import { experience } from "@/data/experience";
import type { ExperienceItem } from "@/types";
import { EASE_CINEMATIC } from "@/styles/animations";

function formatDateRange(startDate: string, endDate: string | "Present"): string {
  const fmt = (d: string) => {
    const [year, month] = d.split("-");
    return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };
  return `${fmt(startDate)} — ${endDate === "Present" ? "Present" : fmt(endDate)}`;
}

function calcDuration(startDate: string, endDate: string | "Present"): string {
  const start = new Date(startDate + "-01");
  const end = endDate === "Present" ? new Date() : new Date(endDate + "-01");
  const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y > 0) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m > 0) parts.push(`${m} mo`);
  return parts.join(" ");
}

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const isLatest = index === 0;

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-12 group/item">
      {/* ── Left: index + connector ── */}
      <div className="flex flex-col items-center shrink-0 pt-1 select-none">
        {/* Dot with pulse on latest */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, ease: EASE_CINEMATIC, delay: 0.1 }}
          className="relative z-10 shrink-0"
        >
          <div
            className={`w-3 h-3 rounded-full border-2 bg-brand-bg ${
              isLatest
                ? "border-brand-accent shadow-[0_0_12px_var(--brand-accent)]"
                : "border-brand-border group-hover/item:border-brand-accent"
            } transition-all duration-500`}
          />
          {isLatest && (
            <span className="absolute inset-0 rounded-full border-2 border-brand-accent animate-ping opacity-40" />
          )}
        </motion.div>

        {/* Connector line */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE_CINEMATIC, delay: 0.3 }}
          style={{ transformOrigin: "top" }}
          className="w-px flex-1 mt-2 bg-linear-to-b from-brand-accent via-brand-border to-transparent group-last/item:hidden"
        />
      </div>

      {/* ── Right: content ── */}
      <div className="flex-1 pb-16 group-last/item:pb-0">
        {/* Date + duration row */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-brand-accent">
            {formatDateRange(item.startDate, item.endDate)}
          </span>
          <span className="font-mono text-[0.65rem] tracking-wide text-brand-text-muted">
            · {calcDuration(item.startDate, item.endDate)}
          </span>
          {isLatest && (
            <span className="font-mono text-[0.6rem] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full bg-(--brand-accent)/10 border border-(--brand-accent)/30 text-brand-accent">
              Current
            </span>
          )}
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: EASE_CINEMATIC, delay: 0.08 }}
          whileHover={{ y: -3, transition: { duration: 0.25, ease: "easeOut" } }}
          className="relative rounded-xl border border-brand-border bg-brand-surface p-6 md:p-8 overflow-hidden transition-shadow duration-500 hover:border-(--brand-accent)/25 hover:shadow-[0_0_40px_-8px_var(--brand-accent)]"
        >
          {/* Subtle number backdrop */}
          <span
            aria-hidden="true"
            className="absolute right-5 top-3 font-mono text-[4.5rem] font-bold leading-none text-(--brand-text-muted)/4 select-none pointer-events-none"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="relative flex flex-col gap-5">
            {/* Header */}
            <div>
              <h3 className="heading-md text-brand-text mb-1">{item.role}</h3>
              <p className="text-sm text-brand-text-secondary">
                {item.company}
                {item.location && (
                  <span className="text-brand-text-muted"> · {item.location}</span>
                )}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-brand-text-secondary max-w-2xl">
              {item.description}
            </p>

            {/* Achievements — impact-first callout */}
            {item.achievements.length > 0 && (
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-brand-text-muted mb-3">
                  Key Impact
                </p>
                <ul className="flex flex-col gap-2.5">
                  {item.achievements.map((a, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, ease: EASE_CINEMATIC, delay: 0.25 + i * 0.07 }}
                      className="flex items-start gap-3 text-sm text-brand-text-secondary"
                    >
                      <span className="shrink-0 mt-1.5 w-1 h-1 rounded-full bg-brand-accent" aria-hidden="true" />
                      {a}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stack */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-brand-border">
              {item.stack.map((tech) => (
                <Tag key={tech} variant="subtle" size="sm">
                  {tech}
                </Tag>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 60%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="entry-journey section-breath-xl relative section-gradient-experience"
    >
      <div className="section-container">
        {/* Section Number — slides from right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="mb-4 text-right"
        >
          <span 
            className="font-mono text-7xl font-bold select-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1px rgba(168, 85, 247, 0.4)",
            }}
          >
            03
          </span>
        </motion.div>

        {/* Header — slides from right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.1 }}
          className="mb-4"
        >
          <SectionLabel>Timeline</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="mb-14"
        >
          <h2 className="heading-lg text-brand-text max-w-2xl">
            Where I&apos;ve worked and{" "}
            <GradientText>what I&apos;ve built.</GradientText>
          </h2>
        </motion.div>

        {/* Timeline list */}
        <div className="relative flex flex-col">
          {/* Scroll-driven background line (decorative, behind items) */}
          <div
            aria-hidden="true"
            className="absolute left-1.25 top-0 bottom-0 w-px bg-(--brand-border)/40 overflow-hidden"
          >
            <motion.div
              className="w-full bg-linear-to-b from-(--brand-accent)/60 to-transparent"
              style={{ height: lineHeight }}
            />
          </div>

          {experience.map((item, index) => (
            <ExperienceCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
