"use client";

import { HorizontalScrollSection } from "@/components/shared/HorizontalScrollSection";

// Journey data - chapters of your career/life
const journeySlides = [
  {
    id: "chapter-1",
    image: "/images/journey-foundation.svg",
    title: "FOUNDATION",
    subtitle: "2017 · WHERE IT BEGAN",
    description:
      "Started with curiosity and code. Long nights, small screens, a craft forged under pressure. The first lines of code I wrote looked like prayers.",
    accentColor: "#00C6FF",
    kanji: "基礎",
  },
  {
    id: "chapter-2",
    image: "/images/journey-growth.svg",
    title: "GROWTH",
    subtitle: "2019 · THE EXPANSION",
    description:
      "From individual contributor to technical leader. New challenges, bigger systems, teams to guide. Learning that code is only half the craft.",
    accentColor: "#7928CA",
    kanji: "成長",
  },
  {
    id: "chapter-3",
    image: "/images/journey-mastery.svg",
    title: "MASTERY",
    subtitle: "2023 · THE REFINEMENT",
    description:
      "Architecture at scale. AI-first engineering. Building systems that serve millions. The craft becomes art when you stop thinking about the tools.",
    accentColor: "#00ffaa",
    kanji: "熟練",
  },
  {
    id: "chapter-4",
    image: "/images/journey-future.svg",
    title: "FUTURE",
    subtitle: "NOW · THE HORIZON",
    description:
      "What comes next is unwritten. New frontiers in AI, new ways to build, new problems worth solving. The journey continues.",
    accentColor: "#f59e0b",
    kanji: "未来",
  },
];

export function JourneySection() {
  return (
    <section id="journey" className="relative">
      {/* Section header - appears before horizontal scroll */}
      <div className="section-container py-20">
        <div className="flex items-center gap-4 mb-6">
          <span
            className="font-mono text-7xl font-bold select-none"
            style={{
              color: "transparent",
              WebkitTextStroke: "1px rgba(121, 40, 202, 0.3)",
            }}
          >
            03
          </span>
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-accent">
              三 · JOURNEY · 旅路
            </span>
            <h2 className="heading-lg text-brand-text mt-2">
              The path that led here
            </h2>
          </div>
        </div>
        <p className="text-brand-text-secondary max-w-2xl">
          Scroll to travel through the chapters. Each phase shaped the engineer I am today.
        </p>
      </div>

      {/* Horizontal scroll experience */}
      <HorizontalScrollSection slides={journeySlides} />
    </section>
  );
}
