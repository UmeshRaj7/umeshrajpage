"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { GradientText } from "@/components/shared/GradientText";
import { articles, writingThought } from "@/data/articles";
import { EASE_CINEMATIC } from "@/styles/animations";
import type { ArticleItem } from "@/types";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });
}

function ArticleRow({ article, index }: { article: ArticleItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: index * 0.09 }}
    >
      {/* Top separator with draw-in */}
      <motion.div
        className="h-px bg-brand-border"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC, delay: index * 0.09 }}
        style={{ transformOrigin: "left" }}
      />

      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group/row flex gap-6 md:gap-10 py-8 items-start transition-all duration-300"
        aria-label={`Read ${article.title}`}
      >
        {/* Index number */}
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC, delay: index * 0.09 + 0.15 }}
          className="hidden sm:block font-mono text-[0.6rem] tracking-[0.2em] text-brand-text-muted shrink-0 pt-1.5"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-3 min-w-0">
          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45, ease: EASE_CINEMATIC, delay: index * 0.09 + 0.1 }}
            className="flex items-center gap-3 flex-wrap"
          >
            <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-brand-accent">
              {article.platform}
            </span>
            <span className="text-brand-text-muted opacity-30 text-xs">·</span>
            <span className="flex items-center gap-1 text-xs text-brand-text-muted font-mono">
              <Clock size={10} className="shrink-0" />
              {article.readTime} min
            </span>
            <span className="text-brand-text-muted opacity-30 text-xs">·</span>
            <span className="text-xs text-brand-text-muted font-mono">
              {formatDate(article.publishedAt)}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h3
            initial={{ opacity: 0, filter: "blur(4px)", y: 6 }}
            animate={inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: index * 0.09 + 0.18 }}
            className="heading-sm text-brand-text leading-snug group-hover/row:text-brand-accent transition-colors duration-300 pr-6"
          >
            {article.title}
          </motion.h3>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.55, ease: EASE_CINEMATIC, delay: index * 0.09 + 0.28 }}
            className="text-sm leading-relaxed text-brand-text-secondary max-w-2xl"
          >
            {article.summary}
          </motion.p>

          {/* Tags */}
          {article.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, ease: EASE_CINEMATIC, delay: index * 0.09 + 0.35 }}
              className="flex flex-wrap gap-2 mt-1"
            >
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.6rem] tracking-wide text-brand-text-muted"
                >
                  #{tag.toLowerCase()}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {/* Arrow */}
        <ArrowUpRight
          size={16}
          className="shrink-0 mt-1 text-brand-accent opacity-0 group-hover/row:opacity-100 transition-all duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  );
}

export function WritingSection() {
  return (
    <section 
      id="writing" 
      className="entry-library section-padding relative section-gradient-writing"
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
              WebkitTextStroke: "1px rgba(236, 72, 153, 0.4)",
            }}
          >
            06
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
          <SectionLabel>Writing</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="mb-14"
        >
          <h2 className="heading-lg text-brand-text max-w-2xl">
            Thinking{" "}
            <GradientText>out loud.</GradientText>
          </h2>
        </motion.div>

        {/* Featured thought / pullquote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_CINEMATIC, delay: 0.15 }}
          className="relative mb-14 pl-6 md:pl-8"
        >
          {/* Left rule */}
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-px"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE_CINEMATIC, delay: 0.3 }}
            style={{
              background: "linear-gradient(to bottom, var(--brand-accent), transparent)",
              transformOrigin: "top",
            }}
          />
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="text-lg md:text-xl leading-relaxed text-brand-text-secondary font-light italic max-w-2xl"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            &ldquo;{writingThought}&rdquo;
          </motion.p>
        </motion.blockquote>

        {/* Article list — editorial rows */}
        <div>
          {articles.map((article, i) => (
            <ArticleRow key={article.id} article={article} index={i} />
          ))}

          {/* Final separator */}
          <motion.div
            className="h-px bg-brand-border"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
            style={{ transformOrigin: "left" }}
          />
        </div>
      </div>
    </section>
  );
}
