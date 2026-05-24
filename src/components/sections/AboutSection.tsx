"use client";

import {
  Layers,
  Server,
  Users,
  Cpu,
  LayoutTemplate,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { GlowCard } from "@/components/shared/GlowCard";
import { GradientText } from "@/components/shared/GradientText";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { ShatterImage } from "@/components/shared/ShatterImage";
import { profile } from "@/data/profile";
import { capabilities, aboutStats } from "@/data/about";
import type { CapabilityIcon } from "@/types";

const iconMap: Record<CapabilityIcon, LucideIcon> = {
  layers: Layers,
  server: Server,
  users: Users,
  cpu: Cpu,
  "layout-template": LayoutTemplate,
  "git-branch": GitBranch,
};

export function AboutSection() {
  // Colors for each stat
  const statColors = [
    "0, 198, 255",    // Cyan
    "168, 85, 247",   // Purple
    "16, 185, 129",   // Emerald
    "245, 158, 11",   // Amber
  ];
  
  return (
    <section
      id="about"
      className="entry-identity section-breath-lg relative section-gradient-about"
    >
      <div className="section-container relative z-10">
        {/* ── Section Number ──────────────────────────────────── */}
        <AnimatedSection variant="rise" className="mb-4">
          <span 
            className="font-mono text-7xl font-bold select-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1px rgba(0, 198, 255, 0.3)",
            }}
          >
            01
          </span>
        </AnimatedSection>

        {/* ── Label ──────────────────────────────────────────── */}
        <AnimatedSection variant="rise" className="mb-8">
          <SectionLabel>Identity</SectionLabel>
        </AnimatedSection>

        {/* ── Photo with Shatter Effect ─────────────────────── */}
        <AnimatedSection variant="rise" className="mb-10 flex justify-center lg:justify-start lg:mb-14">
          <div className="relative w-fit">
            <ShatterImage
              src="/images/umesh-raj-identity.jpg"
              alt="Umesh Raj - Technical Architect"
              width={280}
              height={350}
              gridSize={4}
              className="rounded-2xl"
            />
            {/* Decorative corner accent */}
            <div 
              className="absolute -bottom-3 -right-3 w-24 h-24 rounded-xl border border-brand-accent/20 pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(0,198,255,0.05) 0%, transparent 50%)" }}
            />
          </div>
        </AnimatedSection>

        {/* ── Two-column layout ──────────────────────────────── */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-24">
          {/* Left: bio + stats — slides from left warmly ────── */}
          <AnimatedSection variant="rise" className="flex flex-col gap-8">
            <h2 className="heading-lg text-[var(--brand-text)]">
              The kind of engineer who{" "}
              <GradientText>does more than ship.</GradientText>
            </h2>

            <div className="flex flex-col gap-5">
              {profile.bio.map((para, i) => (
                <p
                  key={i}
                  className="text-[1.0625rem] leading-[1.8] text-[var(--brand-text-secondary)]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Stats row with animated counters */}
            <div className="grid grid-cols-2 gap-y-8 gap-x-6 pt-8 border-t border-[var(--brand-border)] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {aboutStats.map((stat, index) => {
                // Parse numeric value and suffix
                const match = stat.value.match(/^(\d+)(.*)$/);
                const numValue = match ? parseInt(match[1], 10) : 0;
                const suffix = match ? match[2] : "";
                const color = statColors[index % statColors.length];
                
                return (
                  <div key={stat.label} className="flex flex-col gap-2">
                    <AnimatedCounter
                      value={numValue}
                      suffix={suffix}
                      duration={1.5 + index * 0.3}
                      color={color}
                      className="heading-md leading-none"
                      style={{ color: `rgb(${color})` }}
                    />
                    <span className="font-mono text-[0.7rem] font-medium tracking-[0.14em] uppercase text-[var(--brand-text-muted)]">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Right: capability grid — emerges with confidence ─ */}
          <AnimatedSection
            variant="rise"
            delay={0.2}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 content-start"
          >
            {capabilities.map((cap, index) => {
              const Icon = iconMap[cap.iconKey];
              // Alternate glow colors for variety
              const glowColors = ["cyan", "violet", "emerald", "amber"] as const;
              const cardColors = [
                { bg: "rgba(0,198,255,0.08)", text: "#00C6FF" },
                { bg: "rgba(121,40,202,0.08)", text: "#A855F7" },
                { bg: "rgba(16,185,129,0.08)", text: "#10B981" },
                { bg: "rgba(245,158,11,0.08)", text: "#F59E0B" },
                { bg: "rgba(236,72,153,0.08)", text: "#EC4899" },
                { bg: "rgba(59,130,246,0.08)", text: "#3B82F6" },
              ];
              const glow = glowColors[index % glowColors.length];
              const colors = cardColors[index % cardColors.length];
              
              return (
                <GlowCard key={cap.title} glow={glow} className="p-5 flex flex-col gap-3.5">
                  <div className="flex items-start gap-3">
                    <span 
                      className="mt-0.5 flex shrink-0 items-center justify-center w-8 h-8 rounded-lg"
                      style={{ background: colors.bg, color: colors.text }}
                    >
                      <Icon size={16} />
                    </span>
                    <h3 className="heading-sm text-[var(--brand-text)] leading-snug">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--brand-text-muted)] pl-11">
                    {cap.description}
                  </p>
                </GlowCard>
              );
            })}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
