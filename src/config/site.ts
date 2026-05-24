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
    email: "umeshau789@gmail.com",
    github: "https://github.com/UmeshRaj7",
    linkedin: "https://www.linkedin.com/in/umesh-raj-425b00135/",
    medium: "https://medium.com/@umeshau789",
  },
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
