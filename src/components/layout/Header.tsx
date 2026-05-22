"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navItems } from "@/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[rgba(5,8,16,0.88)] backdrop-blur-xl border-b border-[var(--brand-border)] shadow-[0_1px_0_rgba(22,32,51,0.5)]"
          : "bg-transparent"
      )}
    >
      <div className="section-container py-4 flex items-center justify-between gap-6">

        {/* ── Logo ─────────────────────────────────────────── */}
        <Link
          href="/"
          className="group flex items-center gap-3 shrink-0"
          aria-label={siteConfig.name}
        >
          {/* Monogram mark */}
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-[var(--brand-accent)] text-[var(--brand-bg)] transition-all duration-300 group-hover:shadow-[0_0_16px_rgba(0,198,255,0.4)]"
            aria-hidden="true"
          >
            UR
          </span>
          <span className="font-display font-semibold text-base text-[var(--brand-text)] tracking-tight hidden sm:block">
            Umesh Raj
          </span>
        </Link>

        {/* ── Desktop Navigation ───────────────────────────── */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="label-mono text-[var(--brand-text-secondary)] hover:text-[var(--brand-accent)] transition-colors duration-200 relative group"
            >
              {item.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--brand-accent)] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTAs ─────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono px-4 py-2 rounded-lg border border-[var(--brand-border)] text-[var(--brand-text-secondary)] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-all duration-200"
          >
            GitHub
          </a>
          <Link
            href="#contact"
            className="label-mono px-5 py-2 rounded-lg bg-[var(--brand-accent)] text-[var(--brand-bg)] font-semibold hover:bg-[rgba(0,198,255,0.88)] hover:shadow-[0_0_20px_rgba(0,198,255,0.3)] transition-all duration-200"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* ── Mobile Toggle ────────────────────────────────── */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 text-[var(--brand-text-secondary)] hover:text-[var(--brand-accent)] transition-colors duration-200"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* ── Mobile Menu ──────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden overflow-hidden"
          >
            <nav
              className="section-container py-4 flex flex-col gap-1 border-t border-[var(--brand-border)] bg-[rgba(5,8,16,0.96)] backdrop-blur-xl"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 label-mono text-[var(--brand-text-secondary)] hover:text-[var(--brand-accent)] hover:bg-[var(--brand-surface)] rounded-xl transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-3 mt-2 border-t border-[var(--brand-border)] flex gap-3">
                <a
                  href={siteConfig.author.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-3 label-mono rounded-xl border border-[var(--brand-border)] text-[var(--brand-text-secondary)] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-all duration-200"
                >
                  GitHub
                </a>
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-3 label-mono rounded-xl bg-[var(--brand-accent)] text-[var(--brand-bg)] font-semibold hover:bg-[rgba(0,198,255,0.88)] transition-all duration-200"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
