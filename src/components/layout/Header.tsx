"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navItems } from "@/config/site";
import { EASE_CINEMATIC, EASE_SMOOTH } from "@/styles/animations";
import { ProgressIndicator } from "@/components/shared/ProgressIndicator";
import { CommandBar } from "@/components/shared/CommandBar";

// Dispatched to CommandBar when the ⌘K button is clicked
const OPEN_CMD_EVENT = "openCommandBar";

export function Header() {
  const [visible,       setVisible]       = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled,      setScrolled]      = useState(false);
  const lastScrollY = useRef(0);

  // ── Scroll handler: direction-aware visibility + active section ──
  useEffect(() => {
    const sectionIds = navItems.map((n) => n.href.slice(1));

    const onScroll = () => {
      const y     = window.scrollY;
      const delta = y - lastScrollY.current;
      lastScrollY.current = y;

      setScrolled(y > 24);

      // Hidden while the hero owns the viewport
      if (y < 120) {
        setVisible(false);
      } else if (delta < -6) {
        // Scrolling UP → reveal header
        setVisible(true);
      } else if (delta > 6) {
        // Scrolling DOWN → hide header (get out of the way)
        setVisible(false);
        if (mobileOpen) setMobileOpen(false);
      }

      // Find active nav section: the highest section whose top ≤ 40% viewport
      const mid = y + window.innerHeight * 0.4;
      let active = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) active = id;
      }
      setActiveSection(active);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // init
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {/* ─── Main header ────────────────────────────────────────── */}
      <motion.header
        initial={false}
        animate={{
          y:       visible ? "0%" : "-100%",
          opacity: visible ? 1    : 0,
        }}
        transition={{ duration: 0.38, ease: EASE_CINEMATIC }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-500",
          scrolled
            ? "bg-[rgba(5,8,16,0.75)] backdrop-blur-xl"
            : "bg-transparent"
        )}
        style={
          scrolled
            ? { borderBottom: "1px solid rgba(22, 32, 51, 0.5)" }
            : {}
        }
        aria-hidden={!visible}
      >
        <div className="section-container py-4 flex items-center justify-between gap-6">

          {/* ── Logo ──────────────────────────────────────────── */}
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0"
            aria-label={siteConfig.name}
            tabIndex={visible ? 0 : -1}
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300"
              style={{
                background: "rgba(0,198,255,0.08)",
                border:     "1px solid rgba(0,198,255,0.18)",
                color:      "var(--brand-accent)",
              }}
              aria-hidden="true"
            >
              UR
            </span>
            <span
              className="font-display font-semibold text-sm tracking-tight hidden sm:block"
              style={{ color: "var(--brand-text-secondary)" }}
            >
              Umesh Raj
            </span>
          </Link>

          {/* ── Desktop nav ───────────────────────────────────── */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const sectionId = item.href.slice(1);
              const isActive  = activeSection === sectionId;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={visible ? 0 : -1}
                  className={cn(
                    "label-mono relative px-3 py-1.5 rounded-md transition-all duration-300",
                    isActive
                      ? "text-brand-accent"
                      : "text-brand-text-muted hover:text-brand-text-secondary hover:bg-white/5"
                  )}
                >
                  {/* Active glow background */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-md"
                      style={{
                        background: "rgba(0, 198, 255, 0.1)",
                        border: "1px solid rgba(0, 198, 255, 0.3)",
                        boxShadow: "0 0 20px rgba(0, 198, 255, 0.15)",
                      }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop right: ⌘K hint ────────────────────────── */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent(OPEN_CMD_EVENT))
              }
              className={cn(
                "group flex items-center gap-2 px-3 py-1.5 rounded-lg",
                "transition-all duration-300",
                "hover:bg-[rgba(0,198,255,0.06)]"
              )}
              style={{
                border: "1px solid var(--brand-border)",
              }}
              tabIndex={visible ? 0 : -1}
              aria-label="Open command bar (Ctrl+K or Cmd+K)"
            >
              <span
                className="label-mono"
                style={{ color: "var(--brand-text-muted)" }}
              >
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd
                  className="label-mono px-1.5 py-0.5 rounded"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border:     "1px solid var(--brand-border)",
                    color:      "var(--brand-text-muted)",
                    fontSize:   "0.58rem",
                  }}
                >
                  ⌘K
                </kbd>
              </span>
            </button>
          </div>

          {/* ── Mobile toggle ─────────────────────────────────── */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 transition-colors duration-200"
            style={{ color: "var(--brand-text-secondary)" }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            tabIndex={visible ? 0 : -1}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{    rotate:  90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* ─── Mobile menu: full-viewport overlay ──────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-55 flex flex-col md:hidden"
            style={{
              background:           "rgba(5, 8, 16, 0.96)",
              backdropFilter:       "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
          >
            {/* Close button top-right */}
            <div className="section-container pt-4 pb-2 flex justify-between items-center">
              <span
                className="font-display font-semibold text-sm"
                style={{ color: "var(--brand-text-secondary)" }}
              >
                Umesh Raj
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2"
                style={{ color: "var(--brand-text-muted)" }}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Nav items — large, centered */}
            <nav
              className="flex-1 flex flex-col justify-center px-8 gap-2"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, i) => {
                const sectionId = item.href.slice(1);
                const isActive  = activeSection === sectionId;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay:    0.06 + i * 0.06,
                      duration: 0.4,
                      ease:     EASE_CINEMATIC,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 transition-colors duration-200"
                      style={{
                        color: isActive
                          ? "var(--brand-text)"
                          : "var(--brand-text-muted)",
                      }}
                    >
                      <span
                        className="font-display font-semibold"
                        style={{ fontSize: "clamp(1.75rem, 7vw, 2.5rem)" }}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom: subtle social links */}
            <motion.div
              className="section-container pb-10 pt-4 flex items-center gap-6"
              style={{ borderTop: "1px solid var(--brand-border)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4, ease: EASE_SMOOTH }}
            >
              <a
                href={siteConfig.author.github}
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono transition-colors duration-200"
                style={{ color: "var(--brand-text-muted)" }}
                onClick={() => setMobileOpen(false)}
              >
                GitHub ↗
              </a>
              <a
                href={siteConfig.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono transition-colors duration-200"
                style={{ color: "var(--brand-text-muted)" }}
                onClick={() => setMobileOpen(false)}
              >
                LinkedIn ↗
              </a>
              <Link
                href="#contact"
                className="label-mono ml-auto transition-colors duration-200"
                style={{ color: "var(--brand-accent)" }}
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Spatial navigation companions ───────────────────────── */}
      <ProgressIndicator />
      <CommandBar />
    </>
  );
}

