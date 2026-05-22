import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "[Company Name — Placeholder]",
    companyUrl: "#",
    role: "Senior Technical Lead",
    startDate: "2022-01",
    endDate: "Present",
    location: "India (Hybrid)",
    description:
      "Leading cross-platform mobile and backend engineering across a large-scale product. Responsible for architectural decisions, delivery quality, and team growth.",
    responsibilities: [
      "Defined and enforced technical architecture across mobile and backend domains",
      "Led a team of 8+ engineers across mobile, API, and platform streams",
      "Collaborated directly with product management to shape roadmap and trade-offs",
      "Established code quality standards, review culture, and CI/CD workflows",
      "Mentored mid-level and senior engineers on architecture, patterns, and execution",
      "Drove performance optimisation resulting in significant improvement across key metrics",
    ],
    achievements: [
      "Reduced release cycle time by 40% through automated QA and deployment pipelines",
      "Architected a modular Flutter codebase handling 1M+ active users",
      "Introduced AI-assisted tooling that accelerated feature velocity by 30%",
    ],
    stack: ["Flutter", "Dart", "Java", "Spring Boot", "PostgreSQL", "Redis", "GCP", "Docker"],
    type: "full-time",
  },
  {
    id: "exp-2",
    company: "[Company Name — Placeholder]",
    companyUrl: "#",
    role: "Mobile & Backend Engineer",
    startDate: "2019-06",
    endDate: "2021-12",
    location: "India",
    description:
      "End-to-end ownership of mobile features and the API layer. Built product features from scratch, improved platform reliability, and participated in system design reviews.",
    responsibilities: [
      "Built and shipped Flutter/Android features from design to production",
      "Developed and maintained RESTful APIs with Java/Spring Boot",
      "Participated in architectural decisions and system design sessions",
      "Collaborated with designers and product managers in agile sprints",
      "Conducted technical interviews and onboarded new team members",
    ],
    achievements: [
      "Delivered a rewrite of the core checkout flow that increased conversion by 18%",
      "Built an offline-first sync engine that worked across poor network conditions",
      "Refactored legacy codebase to reduce crash rate to under 0.1%",
    ],
    stack: ["Flutter", "Dart", "Android", "Java", "Spring Boot", "MySQL", "AWS"],
    type: "full-time",
  },
  {
    id: "exp-3",
    company: "[Company Name — Placeholder]",
    companyUrl: "#",
    role: "Software Engineer",
    startDate: "2017-07",
    endDate: "2019-05",
    location: "India",
    description:
      "Joined as a junior engineer, rapidly taking ownership of mobile features and growing into a trusted contributor on platform decisions.",
    responsibilities: [
      "Developed Android and early Flutter application features",
      "Maintained and improved backend services in Java",
      "Wrote unit and integration tests across mobile and API layers",
      "Participated in sprint planning, retrospectives, and cross-team syncs",
    ],
    achievements: [
      "Built a notification system that improved user re-engagement by 25%",
      "Migrated legacy Android screens to a new architecture reducing code by 35%",
    ],
    stack: ["Android", "Java", "Flutter", "Dart", "Spring Boot", "MySQL"],
    type: "full-time",
  },
];
