"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

type Expression = "neutral" | "blink" | "smile" | "excited" | "wink" | "thinking" | "curious";

interface BitConfig {
  position: { top?: string; bottom?: string; left?: string; right?: string };
  expression: Expression;
  bubble: string;
}

const SECTION_CONFIG: Record<string, BitConfig> = {
  hero:       { position: { bottom: "2rem", right: "2rem" }, expression: "excited", bubble: "Welcome!" },
  about:      { position: { top: "50%", left: "1rem" }, expression: "smile", bubble: "That's me" },
  skills:     { position: { top: "2rem", right: "2rem" }, expression: "curious", bubble: "My toolkit" },
  experience: { position: { bottom: "2rem", left: "2rem" }, expression: "thinking", bubble: "The journey" },
  projects:   { position: { top: "50%", right: "1rem" }, expression: "excited", bubble: "My best work" },
  repos:      { position: { top: "2rem", left: "2rem" }, expression: "curious", bubble: "Open source" },
  writing:    { position: { bottom: "2rem", left: "50%" }, expression: "thinking", bubble: "My thoughts" },
  personal:   { position: { top: "50%", left: "1rem" }, expression: "wink", bubble: "Beyond code" },
  contact:    { position: { top: "50%", right: "2rem" }, expression: "smile", bubble: "Let's talk!" },
};

const DEFAULT_CONFIG: BitConfig = {
  position: { bottom: "2rem", right: "2rem" },
  expression: "neutral",
  bubble: "",
};

// Eye SVG paths for expressions
const EYES: Record<Expression, { left: React.ReactNode; right: React.ReactNode }> = {
  neutral: {
    left: <circle cx="22" cy="28" r="6" fill="var(--brand-accent)" />,
    right: <circle cx="58" cy="28" r="6" fill="var(--brand-accent)" />,
  },
  blink: {
    left: <rect x="16" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
    right: <rect x="52" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
  },
  smile: {
    left: <path d="M16 30 Q22 22 28 30" stroke="var(--brand-accent)" strokeWidth="3" fill="none" />,
    right: <path d="M52 30 Q58 22 64 30" stroke="var(--brand-accent)" strokeWidth="3" fill="none" />,
  },
  excited: {
    left: <circle cx="22" cy="28" r="8" fill="var(--brand-accent)" />,
    right: <circle cx="58" cy="28" r="8" fill="var(--brand-accent)" />,
  },
  wink: {
    left: <circle cx="22" cy="28" r="6" fill="var(--brand-accent)" />,
    right: <rect x="52" y="26" width="12" height="3" rx="1.5" fill="var(--brand-accent)" />,
  },
  thinking: {
    left: <circle cx="20" cy="24" r="6" fill="var(--brand-accent)" />,
    right: <circle cx="56" cy="24" r="6" fill="var(--brand-accent)" />,
  },
  curious: {
    left: <circle cx="26" cy="28" r="6" fill="var(--brand-accent)" />,
    right: <circle cx="62" cy="28" r="6" fill="var(--brand-accent)" />,
  },
};

const MOUTHS: Record<Expression, React.ReactNode> = {
  neutral: <rect x="32" y="48" width="16" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  blink: <rect x="32" y="48" width="16" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  smile: <path d="M28 46 Q40 56 52 46" stroke="var(--brand-text-muted)" strokeWidth="3" fill="none" />,
  excited: <ellipse cx="40" cy="50" rx="6" ry="4" fill="var(--brand-text-muted)" />,
  wink: <path d="M28 46 Q40 56 52 46" stroke="var(--brand-text-muted)" strokeWidth="3" fill="none" />,
  thinking: <rect x="36" y="48" width="10" height="3" rx="1.5" fill="var(--brand-text-muted)" />,
  curious: <ellipse cx="44" cy="50" rx="4" ry="3" fill="var(--brand-text-muted)" />,
};

export function BitMascot() {
  const activeSection = useActiveSection();
  const [isBlinking, setIsBlinking] = useState(false);
  const [showBubble, setShowBubble] = useState(true);

  const config = SECTION_CONFIG[activeSection] || DEFAULT_CONFIG;
  const currentExpression = isBlinking ? "blink" : config.expression;

  // Idle blink every 3-4 seconds
  const blink = useCallback(() => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 150);
  }, []);

  useEffect(() => {
    const interval = setInterval(blink, 3000 + Math.random() * 1000);
    return () => clearInterval(interval);
  }, [blink]);

  // Show bubble briefly when section changes
  useEffect(() => {
    setShowBubble(true);
    const timer = setTimeout(() => setShowBubble(false), 4000);
    return () => clearTimeout(timer);
  }, [activeSection]);

  return (
    <motion.div
      className="fixed z-50 pointer-events-none"
      initial={false}
      animate={{
        top: config.position.top || "auto",
        bottom: config.position.bottom || "auto",
        left: config.position.left || "auto",
        right: config.position.right || "auto",
        y: config.position.top === "50%" ? "-50%" : 0,
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {showBubble && config.bubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className={cn(
              "absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap",
              "px-3 py-1.5 rounded-lg text-sm font-medium",
              "bg-[var(--brand-surface)] border border-[var(--brand-border)]",
              "text-[var(--brand-text)]"
            )}
          >
            {config.bubble}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[var(--brand-surface)] border-r border-b border-[var(--brand-border)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bit face */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="80"
          height="70"
          viewBox="0 0 80 70"
          fill="none"
          className="drop-shadow-[0_0_20px_var(--brand-accent-glow)]"
        >
          {/* Face background */}
          <rect
            x="2"
            y="2"
            width="76"
            height="66"
            rx="16"
            fill="var(--brand-surface)"
            stroke="var(--brand-border)"
            strokeWidth="2"
          />
          {/* Eyes */}
          <motion.g
            key={currentExpression}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1 }}
          >
            {EYES[currentExpression].left}
            {EYES[currentExpression].right}
          </motion.g>
          {/* Mouth */}
          {MOUTHS[currentExpression]}
        </svg>
      </motion.div>
    </motion.div>
  );
}
