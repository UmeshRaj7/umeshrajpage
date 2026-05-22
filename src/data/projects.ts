import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "proj-1",
    name: "[Project Name — Placeholder]",
    tagline: "A cross-platform mobile platform used by 1M+ users",
    description:
      "Architected and led development of a large-scale Flutter application across iOS and Android. Designed the modular feature structure, offline-first sync strategy, and integrated a custom state management system for complex user flows.",
    role: "Technical Lead & Architect",
    stack: ["Flutter", "Dart", "Spring Boot", "PostgreSQL", "Redis", "GCP"],
    category: "mobile",
    image: undefined,
    liveUrl: "#",
    repoUrl: undefined,
    featured: true,
    outcome:
      "Reduced crash rate to <0.1%, improved app store rating from 3.8 to 4.6, shipped 40+ features over 2 years.",
  },
  {
    id: "proj-2",
    name: "[Project Name — Placeholder]",
    tagline: "AI-powered workflow automation system for engineering teams",
    description:
      "Built an internal AI assistant that integrated with the team's existing toolchain to automate code reviews, sprint summaries, and PR descriptions. Used LLM APIs with custom prompt pipelines and a lightweight agent architecture.",
    role: "Sole Engineer & Designer",
    stack: ["TypeScript", "Node.js", "OpenAI API", "LangChain", "Postgres"],
    category: "ai",
    image: undefined,
    liveUrl: undefined,
    repoUrl: "#",
    featured: true,
    outcome:
      "Saved ~6 hours per engineer per week. Adopted by the entire team within 3 weeks of launch.",
  },
  {
    id: "proj-3",
    name: "[Project Name — Placeholder]",
    tagline: "High-performance REST API platform serving 10M+ daily requests",
    description:
      "Redesigned and rebuilt a critical backend service from a monolith to a modular service-oriented architecture. Introduced caching strategies, optimised query plans, and set up observability pipelines.",
    role: "Backend Architect",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Docker", "GCP"],
    category: "backend",
    image: undefined,
    liveUrl: undefined,
    repoUrl: undefined,
    featured: true,
    outcome:
      "Reduced average API latency by 70%, improved throughput 4x, eliminated recurring downtime incidents.",
  },
  {
    id: "proj-4",
    name: "[Project Name — Placeholder]",
    tagline: "Open source Flutter UI component library",
    description:
      "Created a reusable, themeable component library for Flutter applications. Covers common patterns with enterprise-grade accessibility and dark/light mode support.",
    role: "Creator & Maintainer",
    stack: ["Flutter", "Dart"],
    category: "open-source",
    image: undefined,
    liveUrl: undefined,
    repoUrl: "#",
    featured: false,
    outcome: "Adopted by 50+ projects. Community contributions welcome.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
