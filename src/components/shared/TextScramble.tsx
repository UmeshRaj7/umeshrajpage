"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number; // Delay before starting (ms)
  duration?: number; // Total animation duration (ms)
  scrambleChars?: string;
  onComplete?: () => void;
}

const DEFAULT_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`アイウエオカキクケコ";

export function TextScramble({
  text,
  className,
  delay = 0,
  duration = 2000,
  scrambleChars = DEFAULT_CHARS,
  onComplete,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const scramble = useCallback(() => {
    if (prefersReducedMotion) {
      setDisplayText(text);
      setIsComplete(true);
      onComplete?.();
      return;
    }

    const textLength = text.length;
    const iterationsPerChar = Math.floor(duration / (textLength * 50)); // ~50ms per iteration
    let iteration = 0;
    const maxIterations = textLength * iterationsPerChar;

    const interval = setInterval(() => {
      const progress = iteration / maxIterations;
      const revealedCount = Math.floor(progress * textLength);

      let result = "";
      for (let i = 0; i < textLength; i++) {
        if (text[i] === " ") {
          result += " ";
        } else if (i < revealedCount) {
          // Character is revealed
          result += text[i];
        } else {
          // Character is still scrambling
          result += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }
      }

      setDisplayText(result);
      iteration++;

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsComplete(true);
        onComplete?.();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [text, duration, scrambleChars, prefersReducedMotion, onComplete]);

  useEffect(() => {
    const timeoutId = setTimeout(scramble, delay);
    return () => clearTimeout(timeoutId);
  }, [scramble, delay]);

  return (
    <motion.span
      className={cn("inline-block font-mono", className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
    >
      {displayText.split("").map((char, i) => (
        <span
          key={i}
          className={cn(
            "inline-block transition-colors duration-100",
            isComplete && i < text.length && text[i] !== " "
              ? "text-current"
              : "text-brand-accent"
          )}
          style={{
            textShadow: !isComplete ? "0 0 8px currentColor" : undefined,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </motion.span>
  );
}
