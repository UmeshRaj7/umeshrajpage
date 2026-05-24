import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Athma Health Pvt Ltd. (Narayana Health)",
    companyUrl: "https://athma.health/",
    role: "Technical Lead",
    startDate: "2021-11",
    endDate: "Present",
    location: "India (Hybrid)",
    description:
      "Leading cross-platform (Flutter)mobile and backend engineering across a large-scale product. Responsible for architectural decisions, delivery quality, and team growth.",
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
    company: "UIPEP Technologies Pvt Ltd.",
    companyUrl: "https://in.linkedin.com/company/ui-pep-technologies-private-limited",
    role: "Flutter Developer",
    startDate: "2019-12",
    endDate: "2021-11",
    location: "Bangalore, India",
    description:
      "End-to-end ownership of mobile features and the API layer. Built product features from scratch, improved platform reliability, and participated in system design reviews.",
    responsibilities: [
      "Built and shipped Flutter/Android features from design to production",
      "Participated in architectural decisions and system design sessions",
      "Collaborated with designers and product managers in agile sprints",
      "Conducted technical interviews and onboarded new team members",
    ],
    achievements: [
      "Delivered a rewrite of the core checkout flow that increased conversion by 18%",
      "Built an offline-first sync engine that worked across poor network conditions",
      "Refactored legacy codebase to reduce crash rate to under 0.1%",
    ],
    stack: ["Flutter", "Dart", "Android", "Spring Boot", "Firebase", "Node.js", "Cross-platform"],
    type: "full-time",
  },
  {
    id: "exp-3",
    company: "Data Diversity Technologies Pvt Ltd.",
    companyUrl: "https://ezeehealth.in/",
    role: "Android Developer",
    startDate: "2016-12",
    endDate: "2019-11",
    location: "Bangalore, India",
    description:
      "Started my professional journey as a fresher Android Developer. Learned the fundamentals of mobile product engineering by building real features, fixing real bugs, and growing alongside an experienced team in a health-tech environment.",
    responsibilities: [
      "Built Android UI screens and features following designs provided by the team",
      "Fixed bugs and handled maintenance tasks across the mobile application",
      "Wrote basic unit tests and participated in manual QA before releases",
      "Collaborated with senior developers to understand backend API contracts",
      "Attended sprint ceremonies and gradually took on more independent tasks",
    ],
    achievements: [
      "Independently shipped a push notification module that improved user re-engagement by 25%",
      "Migrated legacy Android Activities to a cleaner architecture, reducing boilerplate by 35%",
      "Grew from guided feature work to owning full screens end-to-end within the first year",
    ],
    stack: ["Android", "Java", "XML Layouts", "SQLite", "REST APIs", "Firebase", "Git"],
    type: "full-time",
  },
];
