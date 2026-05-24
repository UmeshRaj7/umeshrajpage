"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

type Expression =
  | "neutral" | "blink" | "smile" | "excited" | "wink" | "thinking" | "curious"
  | "sleepy" | "dizzy" | "gasp" | "smug" | "love" | "peek";

interface BitConfig {
  position: { top?: string; bottom?: string; left?: string; right?: string };
  expression: Expression;
  bubble: string;
}

const SECTION_CONFIG: Record<string, BitConfig> = {
  hero:       { position: { bottom: "2rem", right: "2rem" }, expression: "excited",  bubble: "Welcome!" },
  about:      { position: { top: "50%",    left: "1rem"  }, expression: "smile",    bubble: "That's me" },
  skills:     { position: { top: "2rem",   right: "2rem" }, expression: "curious",  bubble: "My toolkit" },
  experience: { position: { bottom: "2rem", left: "2rem" }, expression: "thinking", bubble: "The journey" },
  projects:   { position: { top: "50%",    right: "1rem" }, expression: "excited",  bubble: "My best work" },
  repos:      { position: { top: "2rem",   left: "2rem"  }, expression: "curious",  bubble: "Open source" },
  writing:    { position: { bottom: "2rem", left: "50%"  }, expression: "thinking", bubble: "My thoughts" },
  personal:   { position: { top: "50%",    left: "1rem"  }, expression: "wink",     bubble: "Beyond code" },
  contact:    { position: { top: "50%",    right: "2rem" }, expression: "smile",    bubble: "Let's talk!" },
};

const DEFAULT_CONFIG: BitConfig = {
  position: { bottom: "2rem", right: "2rem" },
  expression: "neutral",
  bubble: "",
};

// ─── Click quips ────────────────────────────────────────────────────────────

const CLICK_QUIPS = ["Ow!", "Again?!", "Ok ok ok", "Hey!", "...really?", "👀", "hehe"];

// ─── Eye SVG paths ──────────────────────────────────────────────────────────

const EYES: Record<Expression, { left: React.ReactNode; right: React.ReactNode }> = {
  neutral: {
    left:  <circle cx="22" cy="28" r="6"  fill="var(--brand-accent)" />,
    right: <circle cx="58" cy="28" r="6"  fill="var(--brand-accent)" />,
  },
  blink: {
    left:  <rect x="16" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
    right: <rect x="52" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
  },
  smile: {
    left:  <path d="M16 30 Q22 22 28 30" stroke="var(--brand-accent)" strokeWidth="3" fill="none" />,
    right: <path d="M52 30 Q58 22 64 30" stroke="var(--brand-accent)" strokeWidth="3" fill="none" />,
  },
  excited: {
    left:  <circle cx="22" cy="28" r="8"  fill="var(--brand-accent)" />,
    right: <circle cx="58" cy="28" r="8"  fill="var(--brand-accent)" />,
  },
  wink: {
    left:  <circle cx="22" cy="28" r="6"  fill="var(--brand-accent)" />,
    right: <rect x="52" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
  },
  thinking: {
    left:  <circle cx="20" cy="24" r="6"  fill="var(--brand-accent)" />,
    right: <circle cx="56" cy="24" r="6"  fill="var(--brand-accent)" />,
  },
  curious: {
    left:  <circle cx="26" cy="28" r="6"  fill="var(--brand-accent)" />,
    right: <circle cx="62" cy="28" r="6"  fill="var(--brand-accent)" />,
  },
  sleepy: {
    left:  <rect x="16" y="27" width="12" height="4" rx="2" fill="var(--brand-accent)" opacity="0.6" />,
    right: <rect x="52" y="27" width="12" height="4" rx="2" fill="var(--brand-accent)" opacity="0.6" />,
  },
  dizzy: {
    left: (
      <g>
        <line x1="17" y1="23" x2="27" y2="33" stroke="var(--brand-accent)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="23" x2="17" y2="33" stroke="var(--brand-accent)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
    right: (
      <g>
        <line x1="53" y1="23" x2="63" y2="33" stroke="var(--brand-accent)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="63" y1="23" x2="53" y2="33" stroke="var(--brand-accent)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  gasp: {
    left:  <circle cx="22" cy="28" r="9"  fill="var(--brand-accent)" />,
    right: <circle cx="58" cy="28" r="9"  fill="var(--brand-accent)" />,
  },
  smug: {
    left:  <path d="M16 30 Q22 22 28 30" stroke="var(--brand-accent)" strokeWidth="3" fill="none" />,
    right: <rect x="52" y="24" width="12" height="4" rx="2" fill="var(--brand-accent)" />,
  },
  love: {
    left:  <path d="M16 25 C16 22 19 20 22 23 C25 20 28 22 28 25 C28 28 22 33 22 33 C22 33 16 28 16 25 Z" fill="#ff6b9d" />,
    right: <path d="M52 25 C52 22 55 20 58 23 C61 20 64 22 64 25 C64 28 58 33 58 33 C58 33 52 28 52 25 Z" fill="#ff6b9d" />,
  },
  peek: {
    left:  <rect x="16" y="27" width="12" height="5" rx="2.5" fill="var(--brand-accent)" opacity="0.4" />,
    right: <circle cx="58" cy="28" r="6" fill="var(--brand-accent)" />,
  },
};

const MOUTHS: Record<Expression, React.ReactNode> = {
  neutral:  <rect x="32" y="48" width="16" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  blink:    <rect x="32" y="48" width="16" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  smile:    <path d="M28 46 Q40 56 52 46" stroke="var(--brand-text-muted)" strokeWidth="3" fill="none" />,
  excited:  <ellipse cx="40" cy="50" rx="6" ry="4" fill="var(--brand-text-muted)" />,
  wink:     <path d="M28 46 Q40 56 52 46" stroke="var(--brand-text-muted)" strokeWidth="3" fill="none" />,
  thinking: <rect x="36" y="48" width="10" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  curious:  <ellipse cx="44" cy="50" rx="4" ry="3" fill="var(--brand-text-muted)" />,
  sleepy:   <rect x="34" y="50" width="12" height="3" rx="1.5" fill="var(--brand-text-muted)" opacity="0.5" />,
  dizzy:    <path d="M30 50 Q40 44 50 50" stroke="var(--brand-text-muted)" strokeWidth="2.5" fill="none" />,
  gasp:     <ellipse cx="40" cy="52" rx="7" ry="6" fill="var(--brand-text-muted)" />,
  smug:     <path d="M32 48 Q40 52 48 46" stroke="var(--brand-text-muted)" strokeWidth="2.5" fill="none" />,
  love:     <path d="M28 46 Q40 58 52 46" stroke="#ff6b9d" strokeWidth="3" fill="none" />,
  peek:     <rect x="34" y="50" width="12" height="3" rx="1.5" fill="var(--brand-text-muted)" opacity="0.6" />,
};

export function BitMascot() {
  const activeSection = useActiveSection();

  // ── Core display state ────────────────────────────────────────────────────
  const [isBlinking, setIsBlinking]         = useState(false);
  const [showBubble, setShowBubble]         = useState(true);
  const [overrideExpr, setOverrideExpr]     = useState<Expression | null>(null);
  const [overrideBubble, setOverrideBubble] = useState<string | null>(null);

  // ── Idle / sleep state ────────────────────────────────────────────────────
  const [idleStage, setIdleStage]     = useState<"awake" | "bored" | "sleeping">("awake");
  const idleTimerRef                  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sleepTimerRef                 = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Eye tracking ──────────────────────────────────────────────────────────
  const [eyeOffset, setEyeOffset]     = useState({ x: 0, y: 0 });
  const mascotRef                     = useRef<HTMLDivElement>(null);

  // ── Scroll state ─────────────────────────────────────────────────────────
  const lastScrollY                   = useRef(0);
  const scrollVelocityTimer           = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Click tracking ────────────────────────────────────────────────────────
  const clickCountRef                 = useRef(0);
  const clickResetTimer               = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quipIndexRef                  = useRef(0);

  // ── Party mode ───────────────────────────────────────────────────────────
  const [partyMode, setPartyMode]     = useState(false);

  // ── Long visit ───────────────────────────────────────────────────────────
  const longVisitFiredRef             = useRef(false);

  // ── Contact nudge ─────────────────────────────────────────────────────────
  const contactNudgeFiredRef          = useRef(false);
  const contactNudgeTimer             = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Derived values ───────────────────────────────────────────────────────
  const config         = SECTION_CONFIG[activeSection] || DEFAULT_CONFIG;
  const baseExpression = overrideExpr ?? (idleStage === "sleeping" ? "sleepy" : config.expression);
  const currentExpr: Expression = isBlinking && idleStage !== "sleeping" ? "blink" : baseExpression;
  const bubbleText     = overrideBubble ?? (showBubble ? config.bubble : "");

  // ─────────────────────────────────────────────────────────────────────────
  // Helpers
  // ─────────────────────────────────────────────────────────────────────────

  const resetIdleTimers = useCallback(() => {
    if (idleTimerRef.current)  clearTimeout(idleTimerRef.current);
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    idleTimerRef.current  = setTimeout(() => setIdleStage("bored"),    8000);
    sleepTimerRef.current = setTimeout(() => setIdleStage("sleeping"), 20000);
  }, []);

  const wakeUp = useCallback(() => {
    setIdleStage(prev => {
      if (prev === "sleeping") {
        // Delay the reaction bubble slightly so it runs outside this setState
        setTimeout(() => {
          setOverrideExpr("gasp");
          setOverrideBubble("Oh! You're back!");
          setTimeout(() => { setOverrideExpr(null); setOverrideBubble(null); }, 2500);
        }, 0);
      }
      return "awake";
    });
    resetIdleTimers();
  }, [resetIdleTimers]);

  const flashExpression = useCallback((expr: Expression, bubble: string | null, duration = 2500) => {
    setOverrideExpr(expr);
    if (bubble !== null) setOverrideBubble(bubble);
    setTimeout(() => {
      setOverrideExpr(null);
      if (bubble !== null) setOverrideBubble(null);
    }, duration);
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // Idle blink (only when awake)
  // ─────────────────────────────────────────────────────────────────────────

  const blink = useCallback(() => {
    if (idleStage === "sleeping") return;
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 150);
  }, [idleStage]);

  useEffect(() => {
    const interval = setInterval(blink, 3000 + Math.random() * 1000);
    return () => clearInterval(interval);
  }, [blink]);

  // ─────────────────────────────────────────────────────────────────────────
  // Section bubble
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const show = setTimeout(() => setShowBubble(true),  0);
    const hide = setTimeout(() => setShowBubble(false), 4000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [activeSection]);

  // ─────────────────────────────────────────────────────────────────────────
  // Idle machine — start on mount
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    resetIdleTimers();
    return () => {
      if (idleTimerRef.current)  clearTimeout(idleTimerRef.current);
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // Mouse move — eye tracking + wake up
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      wakeUp();
      if (mascotRef.current) {
        const rect = mascotRef.current.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = e.clientX - cx;
        const dy   = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const max  = 3;
        setEyeOffset({
          x: (dx / dist) * Math.min(dist / 80, 1) * max,
          y: (dy / dist) * Math.min(dist / 80, 1) * max,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [wakeUp]);

  // ─────────────────────────────────────────────────────────────────────────
  // Touch — wake up on mobile
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const handleTouch = () => wakeUp();
    window.addEventListener("touchstart", handleTouch, { passive: true });
    return () => window.removeEventListener("touchstart", handleTouch);
  }, [wakeUp]);

  // ─────────────────────────────────────────────────────────────────────────
  // Scroll reactions
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const handleScroll = () => {
      wakeUp();
      const currentY = window.scrollY;
      const delta    = Math.abs(currentY - lastScrollY.current);
      lastScrollY.current = currentY;

      if (delta > 120) {
        flashExpression("dizzy", null, 1200);
      }

      const atBottom = currentY + window.innerHeight >= document.body.scrollHeight - 40;
      if (atBottom) {
        flashExpression("excited", "You made it! 🎉", 3000);
      }

      if (scrollVelocityTimer.current) clearTimeout(scrollVelocityTimer.current);
      scrollVelocityTimer.current = setTimeout(() => {
        if (window.scrollY < 100 && lastScrollY.current > 400) {
          flashExpression("dizzy", "Whoosh!", 1000);
        }
      }, 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollVelocityTimer.current) clearTimeout(scrollVelocityTimer.current);
    };
  }, [wakeUp, flashExpression]);

  // ─────────────────────────────────────────────────────────────────────────
  // Time-aware personality
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const hour    = new Date().getHours();
    const dayName = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()];

    if (hour >= 22 || hour < 4) {
      const t = setTimeout(() => {
        flashExpression("sleepy", "You're up late...", 4000);
      }, 2000);
      return () => clearTimeout(t);
    }
    if (dayName === "Friday") {
      const t = setTimeout(() => {
        setOverrideBubble("Happy Friday 🎉");
        setTimeout(() => setOverrideBubble(null), 4000);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [flashExpression]);

  // ─────────────────────────────────────────────────────────────────────────
  // Long visit — 3 min
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const t = setTimeout(() => {
      if (!longVisitFiredRef.current) {
        longVisitFiredRef.current = true;
        flashExpression("love", "Still reading? I like you. 😊", 5000);
      }
    }, 3 * 60 * 1000);
    return () => clearTimeout(t);
  }, [flashExpression]);

  // ─────────────────────────────────────────────────────────────────────────
  // Contact section nudge — 10s without clicking form
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (contactNudgeTimer.current) clearTimeout(contactNudgeTimer.current);
    if (activeSection === "contact" && !contactNudgeFiredRef.current) {
      contactNudgeTimer.current = setTimeout(() => {
        contactNudgeFiredRef.current = true;
        flashExpression("wink", "Go on... 👀", 4000);
      }, 10000);
    }
    return () => { if (contactNudgeTimer.current) clearTimeout(contactNudgeTimer.current); };
  }, [activeSection, flashExpression]);

  // ─────────────────────────────────────────────────────────────────────────
  // Konami code easter egg
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
    let pos = 0;
    const handleKey = (e: KeyboardEvent) => {
      pos = e.key === KONAMI[pos] ? pos + 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        setPartyMode(true);
        setOverrideExpr("excited");
        setOverrideBubble("You know the code 🕹️");
        setTimeout(() => { setPartyMode(false); setOverrideExpr(null); setOverrideBubble(null); }, 5000);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // Click handler — quips + 5× rapid = party
  // ─────────────────────────────────────────────────────────────────────────

  const handleBitClick = useCallback(() => {
    wakeUp();
    clickCountRef.current += 1;
    if (clickResetTimer.current) clearTimeout(clickResetTimer.current);
    clickResetTimer.current = setTimeout(() => { clickCountRef.current = 0; }, 1500);

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      setPartyMode(true);
      setOverrideExpr("excited");
      setOverrideBubble("Party time! 🎉");
      setTimeout(() => { setPartyMode(false); setOverrideExpr(null); setOverrideBubble(null); }, 4000);
      return;
    }

    const quip = CLICK_QUIPS[quipIndexRef.current % CLICK_QUIPS.length];
    quipIndexRef.current++;
    flashExpression("gasp", quip, 1800);
  }, [wakeUp, flashExpression]);

  // ─────────────────────────────────────────────────────────────────────────
  // Eye tracking: overlay offset only on circle-based expressions
  // ─────────────────────────────────────────────────────────────────────────

  const eyesToRender = ((): { left: React.ReactNode; right: React.ReactNode } => {
    const offX = eyeOffset.x;
    const offY = eyeOffset.y;
    switch (currentExpr) {
      case "neutral":
        return {
          left:  <circle cx={22 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
          right: <circle cx={58 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
        };
      case "excited":
        return {
          left:  <circle cx={22 + offX} cy={28 + offY} r="8" fill="var(--brand-accent)" />,
          right: <circle cx={58 + offX} cy={28 + offY} r="8" fill="var(--brand-accent)" />,
        };
      case "curious":
        return {
          left:  <circle cx={26 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
          right: <circle cx={62 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
        };
      case "wink":
        return {
          left:  <circle cx={22 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
          right: <rect x="52" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
        };
      case "thinking":
        return {
          left:  <circle cx={20 + offX} cy={24 + offY} r="6" fill="var(--brand-accent)" />,
          right: <circle cx={56 + offX} cy={24 + offY} r="6" fill="var(--brand-accent)" />,
        };
      case "peek":
        return {
          left:  <rect x="16" y="27" width="12" height="5" rx="2.5" fill="var(--brand-accent)" opacity="0.4" />,
          right: <circle cx={58 + offX} cy={28 + offY} r="6" fill="var(--brand-accent)" />,
        };
      default:
        return EYES[currentExpr];
    }
  })();

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <motion.div
      ref={mascotRef}
      className="fixed z-50"
      initial={false}
      animate={{
        top:    config.position.top    || "auto",
        bottom: config.position.bottom || "auto",
        left:   config.position.left   || "auto",
        right:  config.position.right  || "auto",
        y: config.position.top === "50%" ? "-50%" : 0,
        rotate: partyMode ? [0, -8, 8, -8, 8, 0] : 0,
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {bubbleText && (
          <motion.div
            key={bubbleText}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className={cn(
              "absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none",
              "px-3 py-1.5 rounded-lg text-sm font-medium",
              "bg-brand-surface border border-brand-border",
              "text-brand-text"
            )}
          >
            {bubbleText}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-brand-surface border-r border-b border-brand-border" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sleepy Z */}
      <AnimatePresence>
        {idleStage === "sleeping" && (
          <motion.span
            initial={{ opacity: 0, y: 0, x: 0 }}
            animate={{ opacity: [0, 1, 0], y: -20, x: 12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute -top-6 right-0 text-brand-accent text-base font-bold pointer-events-none select-none"
          >
            z
          </motion.span>
        )}
      </AnimatePresence>

      {/* Party confetti dots */}
      <AnimatePresence>
        {partyMode && (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full pointer-events-none"
                style={{ background: i % 2 === 0 ? "var(--brand-accent)" : "#7928CA" }}
                initial={{ opacity: 1, x: 40, y: 35, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: 40 + Math.cos((i / 8) * Math.PI * 2) * 60,
                  y: 35 + Math.sin((i / 8) * Math.PI * 2) * 60,
                  scale: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Bit face — clickable */}
      <motion.div
        animate={
          idleStage === "sleeping"
            ? { y: [0, -2, 0] }
            : partyMode
            ? { y: [0, -12, 0, -8, 0], scale: [1, 1.1, 1] }
            : { y: [0, -6, 0] }
        }
        transition={{
          duration: idleStage === "sleeping" ? 4 : partyMode ? 0.5 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        onClick={handleBitClick}
        className="cursor-pointer"
        title="Psst — click me"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        <svg
          width="80"
          height="70"
          viewBox="0 0 80 70"
          fill="none"
          className="drop-shadow-[0_0_20px_var(--brand-accent-glow)]"
        >
          <rect
            x="2" y="2" width="76" height="66" rx="16"
            fill="var(--brand-surface)"
            stroke={partyMode ? "#ff6b9d" : "var(--brand-border)"}
            strokeWidth="2"
          />
          <motion.g
            key={currentExpr}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1 }}
          >
            {eyesToRender.left}
            {eyesToRender.right}
          </motion.g>
          {MOUTHS[currentExpr]}
        </svg>
      </motion.div>
    </motion.div>
  );
}
