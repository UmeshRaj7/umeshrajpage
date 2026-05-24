import type { Capability, Stat } from "@/types";

export const capabilities: Capability[] = [
  {
    iconKey: "layers",
    title: "Mobile Architecture",
    description:
      "Flutter, Android and iOS at production scale. Modular systems, offline sync, and performance-first engineering.",
  },
  {
    iconKey: "server",
    title: "Backend Engineering",
    description:
      "Java/Spring Boot APIs serving millions of requests. Designed for reliability, observability, and long-term growth.",
  },
  {
    iconKey: "users",
    title: "Technical Leadership",
    description:
      "Led cross-functional engineering teams of 8+. Built review culture, mentored engineers, and shaped roadmap decisions.",
  },
  {
    iconKey: "cpu",
    title: "AI-First Systems",
    description:
      "LLM integration, agent pipelines, and workflow automation embedded in how I architect and how I ship.",
  },
  {
    iconKey: "layout-template",
    title: "Product Collaboration",
    description:
      "Worked directly with product and design teams to balance technical decisions against user and business outcomes.",
  },
  {
    iconKey: "git-branch",
    title: "System Design",
    description:
      "Architecture decisions that account for scale, maintainability, team velocity, and long-term craft.",
  },
];

export const aboutStats: Stat[] = [
  { value: "9+", label: "Years engineering" },
  { value:"10+", label:"Apps shipped"},
  { value: "3", label: "Core domains" },
  { value: "10+", label: "Engineers mentored" },
  { value: "3M+", label: "Users impacted" },
];
