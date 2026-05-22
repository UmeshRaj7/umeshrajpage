import Link from "next/link";
import { Code2, Briefcase, BookOpen, Mail, ArrowUpRight } from "lucide-react";
import { siteConfig, navItems } from "@/config/site";

const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.author.github,
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: siteConfig.author.linkedin,
    icon: Briefcase,
  },
  {
    label: "Medium",
    href: siteConfig.author.medium,
    icon: BookOpen,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.author.email}`,
    icon: Mail,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--brand-border)] bg-[var(--brand-bg)]">
      <div className="section-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">

          {/* ── Brand ──────────────────────────────────────── */}
          <div className="space-y-3">
            <p className="font-display font-bold text-lg text-[var(--brand-text)] tracking-tight">
              Umesh Raj Reddy
            </p>
            <p className="label-mono text-[var(--brand-text-muted)]">
              Technical Architect · AI-First Engineer
            </p>
            <p className="text-sm text-[var(--brand-text-secondary)] max-w-xs leading-relaxed">
              Building products that think ahead and move fast.
            </p>
          </div>

          {/* ── Navigation ─────────────────────────────────── */}
          <div className="space-y-4">
            <p className="label-mono text-[var(--brand-text-muted)]">Navigation</p>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[var(--brand-text-secondary)] hover:text-[var(--brand-accent)] transition-colors duration-200 w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* ── Connect ────────────────────────────────────── */}
          <div className="space-y-4">
            <p className="label-mono text-[var(--brand-text-muted)]">Connect</p>
            <div className="flex flex-col gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group inline-flex items-center gap-2 text-sm text-[var(--brand-text-secondary)] hover:text-[var(--brand-accent)] transition-colors duration-200 w-fit"
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                  {!href.startsWith("mailto") && (
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      aria-hidden="true"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ─────────────────────────────────────── */}
        <div className="mt-12 pt-6 border-t border-[var(--brand-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="label-mono text-[var(--brand-text-muted)]">
            © {year} Umesh Raj Reddy. All rights reserved.
          </p>
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono text-[var(--brand-text-muted)] hover:text-[var(--brand-accent)] transition-colors duration-200"
          >
            Built with Next.js & Framer Motion
          </a>
        </div>
      </div>
    </footer>
  );
}
