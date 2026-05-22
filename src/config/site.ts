import type { SiteConfig, NavItem } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Umesh Raj Reddy",
  title: "Umesh Raj Reddy — Technical Architect & AI-First Engineer",
  description:
    "I design and ship products across mobile, backend, web, and AI — with leadership, product thinking, and execution depth.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://umeshrajreddy.dev",
  ogImage: "/og-image.svg",
  author: {
    name: "Umesh Raj Reddy",
    email: "hello@umeshrajreddy.dev",
    github: "https://github.com/umeshrajreddy",
    linkedin: "https://linkedin.com/in/umeshrajreddy",
    medium: "https://medium.com/@umeshrajreddy",
  },
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
