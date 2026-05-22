import type { ArticleItem } from "@/types";

export const writingThought =
  "The best systems are invisible. The best teams don't need heroics. The best products answer questions people didn't know they had.";

export const articles: ArticleItem[] = [
  {
    id: "article-1",
    title: "Why AI-First Engineering Is Not What You Think",
    summary:
      "AI-first engineering isn't about replacing engineers — it's about raising the floor for everyone. Here's how it changes how I architect systems and lead teams.",
    url: "#",
    platform: "Medium",
    tags: ["AI", "Engineering", "Leadership"],
    publishedAt: "2024-11-01",
    readTime: 8,
  },
  {
    id: "article-2",
    title: "Flutter Architecture Patterns That Actually Scale",
    summary:
      "After building Flutter apps for 500k+ and 1M+ user bases, here are the patterns I rely on and the ones I've abandoned. Practical lessons from production.",
    url: "#",
    platform: "Medium",
    tags: ["Flutter", "Architecture", "Mobile"],
    publishedAt: "2024-08-15",
    readTime: 12,
  },
  {
    id: "article-3",
    title: "From Code to Product: How Engineers Can Think Like Founders",
    summary:
      "The best engineers I've worked with don't just build — they understand why. Lessons from working closely with product teams and startup founders.",
    url: "#",
    platform: "Medium",
    tags: ["Product", "Engineering", "Leadership"],
    publishedAt: "2024-05-20",
    readTime: 7,
  },
  {
    id: "article-4",
    title: "Building a Spring Boot API That Survives 10x Traffic",
    summary:
      "Most backend guides stop at 'make it work'. This one covers making it survive — caching strategies, database connection management, and observability.",
    url: "#",
    platform: "Medium",
    tags: ["Java", "Spring Boot", "Backend"],
    publishedAt: "2024-02-10",
    readTime: 14,
  },
];
