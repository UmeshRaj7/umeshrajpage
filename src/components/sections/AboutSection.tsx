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
  return (
    <section
      id="about"
      className="section-padding border-t border-[var(--brand-border)]"
    >
      <div className="section-container">
        {/* ── Label ──────────────────────────────────────────── */}
        <AnimatedSection className="mb-14">
          <SectionLabel>Identity</SectionLabel>
        </AnimatedSection>

        {/* ── Two-column layout ──────────────────────────────── */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-24">
          {/* Left: bio + stats ─────────────────────────────── */}
          <AnimatedSection className="flex flex-col gap-8">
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

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 pt-6 border-t border-[var(--brand-border)] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1.5">
                  <span className="heading-md text-gradient-primary leading-none">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[0.7rem] font-medium tracking-[0.14em] uppercase text-[var(--brand-text-muted)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: capability grid ─────────────────────────── */}
          <AnimatedSection
            delay={0.15}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 content-start"
          >
            {capabilities.map((cap) => {
              const Icon = iconMap[cap.iconKey];
              return (
                <GlowCard key={cap.title} className="p-5 flex flex-col gap-3.5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex shrink-0 items-center justify-center w-8 h-8 rounded-lg bg-[rgba(0,198,255,0.08)] text-[var(--brand-accent)]">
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
