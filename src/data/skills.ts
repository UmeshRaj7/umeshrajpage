import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile",
    icon: "📱",
    skills: [
      { name: "Flutter", level: "core" },
      { name: "Dart", level: "core" },
      { name: "Android", level: "core" },
      { name: "iOS", level: "proficient" },
      { name: "React Native", level: "familiar" },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Java", level: "core" },
      { name: "Spring Boot", level: "core" },
      { name: "REST APIs", level: "core" },
      { name: "Node.js", level: "proficient" },
      { name: "GraphQL", level: "proficient" },
      { name: "gRPC", level: "familiar" },
    ],
  },
  {
    category: "Web",
    icon: "🌐",
    skills: [
      { name: "React", level: "proficient" },
      { name: "Next.js", level: "proficient" },
      { name: "TypeScript", level: "proficient" },
      { name: "Tailwind CSS", level: "proficient" },
    ],
  },
  {
    category: "AI & Automation",
    icon: "🤖",
    skills: [
      { name: "AI Workflows", level: "core" },
      { name: "LLM Integration", level: "proficient" },
      { name: "AI Agents", level: "proficient" },
      { name: "Prompt Engineering", level: "proficient" },
      { name: "LangChain", level: "familiar" },
    ],
  },
  {
    category: "Data & Infra",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", level: "core" },
      { name: "MySQL", level: "core" },
      { name: "Redis", level: "proficient" },
      { name: "Docker", level: "proficient" },
      { name: "GCP", level: "proficient" },
      { name: "AWS", level: "familiar" },
    ],
  },
  {
    category: "Architecture & Leadership",
    icon: "🏛️",
    skills: [
      { name: "System Design", level: "core" },
      { name: "Technical Architecture", level: "core" },
      { name: "Team Leadership", level: "core" },
      { name: "Engineering Mentorship", level: "core" },
      { name: "Product Collaboration", level: "core" },
      { name: "Agile / Scrum", level: "proficient" },
    ],
  },
];
