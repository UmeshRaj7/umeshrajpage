"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, GitFork, ExternalLink, Code2 } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { GradientText } from "@/components/shared/GradientText";
import { repos } from "@/data/repos";
import { EASE_CINEMATIC } from "@/styles/animations";
import { siteConfig } from "@/config/site";
import type { RepoItem } from "@/types";

const langMeta: Record<string, { color: string; dot: string }> = {
  Dart:       { color: "#00C6FF", dot: "#00C6FF" },
  Java:       { color: "#f97316", dot: "#f97316" },
  TypeScript: { color: "#3b82f6", dot: "#3b82f6" },
  Kotlin:     { color: "#7928CA", dot: "#7928CA" },
  Swift:      { color: "#f59e0b", dot: "#f59e0b" },
  Python:     { color: "#00E5AA", dot: "#00E5AA" },
};
const defaultLang = { color: "#8A95AA", dot: "#8A95AA" };

function getTotalStars(items: RepoItem[]) {
  return items.reduce((sum, r) => sum + (r.stars ?? 0), 0);
}

function RepoCard({ repo, index }: { repo: RepoItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px 0px" });
  const [hovered, setHovered] = useState(false);
  const lang = langMeta[repo.language] ?? defaultLang;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_CINEMATIC, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-xl overflow-hidden flex flex-col transition-all duration-500"
      style={{
        border: `1px solid ${hovered ? `${lang.color}45` : "var(--brand-border)"}`,
        background: "var(--brand-surface)",
        boxShadow: hovered ? `0 12px 40px -8px ${lang.color}25` : "none",
      }}
    >
      {/* Left accent rail */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0.5"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC, delay: index * 0.08 + 0.2 }}
        style={{
          background: `linear-gradient(to bottom, ${lang.color}, transparent)`,
          transformOrigin: "top",
          opacity: hovered ? 1 : 0.4,
          transition: "opacity 0.4s",
        }}
      />

      <div className="pl-5 pr-6 pt-5 pb-6 flex flex-col gap-4 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Code2 size={14} style={{ color: lang.color, flexShrink: 0, opacity: 0.8 }} />
            <h3
              className="font-mono font-semibold text-sm leading-none truncate transition-colors duration-300"
              style={{ color: hovered ? lang.color : "var(--brand-text)" }}
            >
              {repo.name}
            </h3>
          </div>
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 transition-all duration-200 opacity-40 hover:opacity-100"
            style={{ color: lang.color }}
            aria-label={`View ${repo.name} on GitHub`}
          >
            <ExternalLink size={14} />
          </a>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-brand-text-secondary flex-1">
          {repo.description}
        </p>

        {/* Topics */}
        {repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {repo.topics.map((topic) => (
              <span
                key={topic}
                className="font-mono text-[0.6rem] tracking-wide px-2 py-0.5 rounded border text-brand-text-muted"
                style={{ borderColor: "var(--brand-border)" }}
              >
                #{topic}
              </span>
            ))}
          </div>
        )}

        {/* Footer: language + stats */}
        <div
          className="flex items-center justify-between gap-3 pt-4"
          style={{ borderTop: "1px solid var(--brand-border)" }}
        >
          {/* Language pill */}
          <span
            className="flex items-center gap-1.5 font-mono text-[0.65rem] tracking-wide"
            style={{ color: lang.color }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{
                background: lang.dot,
                boxShadow: hovered ? `0 0 6px ${lang.dot}` : "none",
                transition: "box-shadow 0.4s",
              }}
            />
            {repo.language}
          </span>

          {/* Stats */}
          <div className="flex items-center gap-4">
            {repo.stars !== undefined && (
              <span className="flex items-center gap-1 text-xs text-brand-text-muted">
                <Star size={11} className="shrink-0" />
                <span className="font-mono">{repo.stars}</span>
              </span>
            )}
            {repo.forks !== undefined && (
              <span className="flex items-center gap-1 text-xs text-brand-text-muted">
                <GitFork size={11} className="shrink-0" />
                <span className="font-mono">{repo.forks}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ReposSection() {
  const totalStars = getTotalStars(repos);

  return (
    <section 
      id="repos" 
      className="entry-workshop section-breath-sm relative section-gradient-repos"
    >
      <div className="section-container">
        {/* Section Number — slides from left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="mb-4"
        >
          <span 
            className="font-mono text-7xl font-bold select-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1px rgba(59, 130, 246, 0.4)",
            }}
          >
            05
          </span>
        </motion.div>

        {/* Header — slides from left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.1 }}
          className="mb-4"
        >
          <SectionLabel>Open Source</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="mb-4"
        >
          <h2 className="heading-lg text-brand-text max-w-2xl">
            Code worth{" "}
            <GradientText>sharing.</GradientText>
          </h2>
        </motion.div>

        {/* Meta row: stats + GitHub link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.18 }}
          className="mb-12 flex items-center gap-6 flex-wrap"
        >
          <span className="font-mono text-[0.68rem] tracking-wide text-brand-text-muted">
            {repos.length} repositories
            <span className="mx-2 opacity-30">·</span>
            <span className="text-brand-accent">{totalStars}</span> total stars
          </span>
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-wide text-brand-text-muted hover:text-brand-accent transition-colors duration-200 ml-auto"
          >
            <Code2 size={12} />
            github profile
            <ExternalLink size={11} className="opacity-60" />
          </a>
        </motion.div>

        {/* Repo grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {repos.map((repo, i) => (
            <RepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
