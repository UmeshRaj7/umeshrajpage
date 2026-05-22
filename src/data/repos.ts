import type { RepoItem } from "@/types";

export const repos: RepoItem[] = [
  {
    id: "repo-1",
    name: "flutter-ui-kit",
    description:
      "A production-grade Flutter component library with theming, accessibility support, and dark/light mode out of the box.",
    language: "Dart",
    stars: 142,
    forks: 28,
    url: "#",
    topics: ["flutter", "dart", "ui", "open-source"],
    type: "personal",
  },
  {
    id: "repo-2",
    name: "springboot-starter-template",
    description:
      "Opinionated Spring Boot starter with pre-configured auth, pagination, exception handling, audit logging, and OpenAPI docs.",
    language: "Java",
    stars: 89,
    forks: 34,
    url: "#",
    topics: ["java", "spring-boot", "backend", "template"],
    type: "personal",
  },
  {
    id: "repo-3",
    name: "ai-dev-workflows",
    description:
      "Collection of practical AI workflow scripts and agents for software development — code review, PR summarisation, test generation.",
    language: "TypeScript",
    stars: 67,
    forks: 12,
    url: "#",
    topics: ["ai", "llm", "automation", "developer-tools"],
    type: "personal",
  },
  {
    id: "repo-4",
    name: "offline-sync-engine",
    description:
      "A robust offline-first sync engine for Flutter apps. Handles conflict resolution, queue management, and delta synchronisation.",
    language: "Dart",
    stars: 45,
    forks: 9,
    url: "#",
    topics: ["flutter", "offline", "sync", "mobile"],
    type: "personal",
  },
];
