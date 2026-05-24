"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Code2, ArrowUpRight, Smartphone, Globe } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { GradientText } from "@/components/shared/GradientText";
import { GlossyCard } from "@/components/shared/GlossyCard";
import { Tag } from "@/components/shared/Tag";
import { ShatterImage } from "@/components/shared/ShatterImage";
import { projects } from "@/data/projects";
import { EASE_CINEMATIC } from "@/styles/animations";
import type { ProjectItem, ProjectCategory } from "@/types";

const categoryLabel: Record<ProjectCategory, string> = {
  mobile: "Mobile",
  web: "Web",
  backend: "Backend",
  ai: "AI / Automation",
  "open-source": "Open Source",
  other: "Other",
};

// Category-specific gradient for the visual zone
const categoryGradient: Record<ProjectCategory, string> = {
  mobile:
    "linear-gradient(135deg, #00C6FF18 0%, #050810 60%), radial-gradient(ellipse at 20% 50%, #00C6FF22 0%, transparent 60%)",
  ai: "linear-gradient(135deg, #7928CA18 0%, #050810 60%), radial-gradient(ellipse at 80% 20%, #7928CA25 0%, transparent 60%)",
  backend:
    "linear-gradient(135deg, #00ffaa14 0%, #050810 60%), radial-gradient(ellipse at 30% 70%, #00C6FF18 0%, transparent 60%)",
  web: "linear-gradient(135deg, #3b82f618 0%, #050810 60%), radial-gradient(ellipse at 70% 30%, #00C6FF20 0%, transparent 55%)",
  "open-source":
    "linear-gradient(135deg, #f59e0b14 0%, #050810 60%), radial-gradient(ellipse at 50% 80%, #f59e0b18 0%, transparent 60%)",
  other:
    "linear-gradient(135deg, #6b728018 0%, #050810 60%), radial-gradient(ellipse at 50% 50%, #6b728020 0%, transparent 60%)",
};

const categoryAccent: Record<ProjectCategory, string> = {
  mobile: "#00C6FF",
  ai: "#7928CA",
  backend: "#00ffaa",
  web: "#3b82f6",
  "open-source": "#f59e0b",
  other: "#6b7280",
};

// Map project index to placeholder images
const projectImages = [
  "/images/project-1.svg",
  "/images/project-2.svg",
  "/images/project-3.svg",
  "/images/project-4.svg",
];

function ProjectVisualZone({
  project,
  index,
  isHovered,
}: {
  project: ProjectItem;
  index: number;
  isHovered: boolean;
}) {
  const accent = categoryAccent[project.category];
  const imageSrc = project.image ?? projectImages[index % projectImages.length];
  
  return (
    <div
      className="relative overflow-hidden min-h-60 md:min-h-[280px]"
      style={{ background: categoryGradient[project.category] }}
    >
      {/* Shatter Image */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <ShatterImage
          src={imageSrc}
          alt={`${project.name} preview`}
          width={400}
          height={240}
          gridSize={4}
          className="rounded-lg"
        />
      </div>

      {/* Category label - floats on top */}
      <div className="absolute top-5 left-5 z-10">
        <span
          className="font-mono text-[0.62rem] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border backdrop-blur-sm"
          style={{ color: accent, borderColor: `${accent}40`, background: `${accent}20` }}
        >
          {categoryLabel[project.category]}
        </span>
      </div>

      {/* Large index number */}
      <div
        className="absolute bottom-4 right-6 font-mono font-bold leading-none select-none pointer-events-none z-10"
        style={{ fontSize: "5rem", color: `${accent}15` }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Role badge */}
      <div className="absolute bottom-5 left-5 z-10">
        <span className="font-mono text-[0.6rem] tracking-wide text-white/40 backdrop-blur-sm px-2 py-1 rounded">
          {project.role}
        </span>
      </div>
      
      {/* Hover glow pulse for adjacent cards effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${accent}15 0%, transparent 70%)`,
        }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

function FeaturedProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const isReversed = index % 2 === 1;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC, delay: index * 0.08 }}
    >
      <GlossyCard 
        className="group/card"
        shine={true}
        glow={true}
        scale={true}
      >
        <div 
          className={`grid md:grid-cols-2 ${isReversed ? "md:[&>*:first-child]:order-last" : ""}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Visual zone with shatter effect */}
          <div>
            <ProjectVisualZone project={project} index={index} isHovered={isHovered} />
          </div>

        {/* Content zone */}
        <div className="flex flex-col gap-5 p-7 md:p-9">
          {/* Name + tagline */}
          <div className="flex flex-col gap-2 flex-1">
            <h3 className="heading-md text-brand-text leading-tight">{project.name}</h3>
            <p className="text-sm font-medium text-(--brand-accent)/80 leading-snug">
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-brand-text-secondary">
            {project.description}
          </p>

          {/* Outcome callout */}
          <div className="rounded-lg border border-(--brand-accent)/15 bg-(--brand-accent)/5 px-4 py-3">
            <p className="font-mono text-[0.6rem] tracking-[0.14em] uppercase text-(--brand-accent)/60 mb-1">
              Outcome
            </p>
            <p className="text-sm text-brand-text-secondary leading-relaxed">
              {project.outcome}
            </p>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Tag key={tech} variant="subtle" size="sm">
                {tech}
              </Tag>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 pt-1 border-t border-brand-border flex-wrap">
            {project.androidUrl && (
              <a
                href={project.androidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-wide uppercase text-brand-text-muted hover:text-[#3ddc84] transition-colors duration-200"
              >
                <Smartphone size={13} />
                Android
              </a>
            )}
            {project.iosUrl && (
              <a
                href={project.iosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-wide uppercase text-brand-text-muted hover:text-[#a2aaad] transition-colors duration-200"
              >
                <Smartphone size={13} />
                iOS
              </a>
            )}
            {project.webUrl && (
              <a
                href={project.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-wide uppercase text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
              >
                <Globe size={13} />
                Web
              </a>
            )}
            {project.repoUrl && project.repoUrl !== "#" && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-wide uppercase text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
              >
                <Code2 size={13} />
                Source
              </a>
            )}
            <span className="ml-auto opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
              <ArrowUpRight size={14} className="text-(--brand-accent)/50" />
            </span>
          </div>
        </div>
        </div>
      </GlossyCard>
    </motion.div>
  );
}

function CompactProjectCard({ project }: { project: ProjectItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const accent = categoryAccent[project.category];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      className="group/compact relative rounded-xl border border-brand-border bg-brand-surface p-6 flex flex-col gap-4 transition-all duration-300 hover:border-(--brand-accent)/20 hover:shadow-[0_8px_30px_-8px_rgba(0,198,255,0.1)]"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="font-mono text-[0.6rem] tracking-[0.14em] uppercase"
          style={{ color: accent }}
        >
          {categoryLabel[project.category]}
        </span>
        {project.repoUrl && project.repoUrl !== "#" && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
            aria-label="View repository"
          >
            <Code2 size={14} />
          </a>
        )}
      </div>
      <div>
        <h3 className="heading-sm text-brand-text mb-1.5">{project.name}</h3>
        <p className="text-sm text-brand-text-secondary leading-relaxed">{project.tagline}</p>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.stack.map((tech) => (
          <Tag key={tech} variant="subtle" size="sm">
            {tech}
          </Tag>
        ))}
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section 
      id="projects" 
      className="entry-gallery section-breath-xl relative section-gradient-projects"
    >
      <div className="section-container">
        {/* Section Number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="mb-4"
        >
          <span 
            className="font-mono text-7xl font-bold select-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1px rgba(245, 158, 11, 0.4)",
            }}
          >
            04
          </span>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: 0.1 }}
          className="mb-4"
        >
          <SectionLabel>Work</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="mb-14"
        >
          <h2 className="heading-lg text-brand-text max-w-2xl">
            Selected work,{" "}
            <GradientText>built to last.</GradientText>
          </h2>
        </motion.div>

        {/* Featured — editorial alternating layout */}
        <div className="flex flex-col gap-5">
          {featured.map((project, i) => (
            <FeaturedProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Non-featured compact grid */}
        {rest.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {rest.map((project) => (
              <CompactProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
