"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_CINEMATIC, EASE_SMOOTH } from "@/styles/animations";

// The spatial map — rooms of the journey
const COMMANDS = [
  { id: "hero",       label: "Arrival",       hint: "The beginning",                 href: "#hero"       },
  { id: "about",      label: "Identity",       hint: "Who Umesh is",                 href: "#about"      },
  { id: "skills",     label: "Architecture",   hint: "Technical breadth & depth",    href: "#skills"     },
  { id: "experience", label: "Journey",        hint: "Career & leadership history",  href: "#experience" },
  { id: "projects",   label: "Gallery",        hint: "Featured work & impact",       href: "#projects"   },
  { id: "repos",      label: "Workshop",       hint: "Open source & code",           href: "#repos"      },
  { id: "writing",    label: "Library",        hint: "Articles & thinking",          href: "#writing"    },
  { id: "personal",   label: "Private Study",  hint: "The person beyond the work",   href: "#personal"   },
  { id: "contact",    label: "Connect",        hint: "Start a conversation",         href: "#contact"    },
] as const;

type Command = (typeof COMMANDS)[number];

// Custom event name — triggered by the header's ⌘K button
const OPEN_EVENT = "openCommandBar";

export function CommandBar() {
  const [open, setOpen]               = useState(false);
  const [query, setQuery]             = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered: Command[] = COMMANDS.filter(
    (cmd) =>
      query === "" ||
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.hint.toLowerCase().includes(query.toLowerCase())
  );

  // Global keyboard shortcut: Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Custom event from the header ⌘K button click
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
  }, []);

  // Focus input on open, reset state
  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      // Defer to let animation begin first
      const id = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
  }, [open]);

  // Reset active index when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Smooth-scroll to section then close
  const navigate = useCallback((href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    // Small delay so the close animation runs before scroll
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 160);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const cmd = filtered[activeIndex];
      if (cmd) navigate(cmd.href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* ── Backdrop ───────────────────────────────────────── */}
          <motion.div
            className="fixed inset-0 z-60"
            style={{
              background: "rgba(5, 8, 16, 0.80)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* ── Command panel ──────────────────────────────────── */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigate"
            className={cn(
              "fixed top-[18%] left-1/2 z-70 w-full px-4",
              "max-w-120"
            )}
            style={{ translateX: "-50%" }}
            initial={{ opacity: 0, scale: 0.96, y: -16 }}
            animate={{ opacity: 1, scale: 1,    y: 0   }}
            exit={  { opacity: 0, scale: 0.96, y: -16 }}
            transition={{ duration: 0.24, ease: EASE_CINEMATIC }}
            onKeyDown={handleKeyDown}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background:     "rgba(11, 15, 26, 0.92)",
                border:         "1px solid var(--brand-border)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow:      "0 32px 80px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0,198,255,0.06)",
              }}
            >
              {/* Search input row */}
              <div
                className="flex items-center gap-3 px-5 py-4"
                style={{ borderBottom: "1px solid var(--brand-border)" }}
              >
                {/* Search icon */}
                <svg
                  width="15" height="15" viewBox="0 0 15 15" fill="none"
                  aria-hidden="true"
                  style={{ color: "var(--brand-text-muted)", flexShrink: 0 }}
                >
                  <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Navigate to..."
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{
                    color:           "var(--brand-text)",
                    caretColor:      "var(--brand-accent)",
                    fontFamily:      "var(--font-mono)",
                    letterSpacing:   "0.01em",
                  }}
                />

                <kbd
                  className="label-mono px-2 py-1 rounded"
                  style={{
                    border:     "1px solid var(--brand-border)",
                    color:      "var(--brand-text-muted)",
                    fontSize:   "0.6rem",
                  }}
                >
                  ESC
                </kbd>
              </div>

              {/* Results list */}
              <div className="py-2" style={{ maxHeight: "280px", overflowY: "auto" }}>
                {filtered.length === 0 ? (
                  <p
                    className="label-mono px-5 py-4"
                    style={{ color: "var(--brand-text-muted)" }}
                  >
                    No rooms found
                  </p>
                ) : (
                  filtered.map((cmd, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <button
                        key={cmd.id}
                        className="w-full flex items-center gap-4 px-5 py-3 text-left transition-colors duration-150"
                        style={{
                          background: isActive
                            ? "rgba(0, 198, 255, 0.06)"
                            : "transparent",
                          color: isActive
                            ? "var(--brand-text)"
                            : "var(--brand-text-secondary)",
                        }}
                        onClick={() => navigate(cmd.href)}
                        onMouseEnter={() => setActiveIndex(i)}
                      >
                        {/* Active accent bar */}
                        <span
                          className="rounded-full shrink-0 transition-colors duration-150"
                          style={{
                            width:      "2px",
                            height:     "24px",
                            background: isActive
                              ? "var(--brand-accent)"
                              : "transparent",
                          }}
                        />

                        {/* Text content */}
                        <span className="flex-1 min-w-0">
                          <span
                            className="block text-sm font-medium"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {cmd.label}
                          </span>
                          <span
                            className="block mt-0.5 label-mono"
                            style={{ color: "var(--brand-text-muted)" }}
                          >
                            {cmd.hint}
                          </span>
                        </span>

                        {/* Enter hint on active row */}
                        {isActive && (
                          <motion.kbd
                            className="label-mono px-2 py-1 rounded shrink-0"
                            style={{
                              border:   "1px solid var(--brand-border)",
                              color:    "var(--brand-text-muted)",
                              fontSize: "0.6rem",
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.15 }}
                          >
                            ↵
                          </motion.kbd>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer hint */}
              <div
                className="flex items-center justify-between px-5 py-2.5"
                style={{
                  borderTop: "1px solid var(--brand-border)",
                  opacity: 0.5,
                }}
              >
                <span className="label-mono" style={{ color: "var(--brand-text-muted)" }}>
                  ↑↓ navigate
                </span>
                <span className="label-mono" style={{ color: "var(--brand-text-muted)" }}>
                  ↵ enter room
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
