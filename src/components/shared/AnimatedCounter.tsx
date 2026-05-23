"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useAnimate } from "framer-motion";

interface AnimatedCounterProps {
  value: number | string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  color?: string;
  style?: CSSProperties;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2,
  className = "",
  color = "0, 198, 255",
  style,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");
  const [isComplete, setIsComplete] = useState(false);
  const [scope, animate] = useAnimate();

  // Parse the numeric part
  const numericValue = typeof value === "string" 
    ? parseInt(value.replace(/[^0-9]/g, ""), 10) 
    : value;

  useEffect(() => {
    if (!inView) return;

    const startTime = Date.now();
    const endTime = startTime + duration * 1000;
    const scrambleDuration = duration * 0.3 * 1000;

    const runAnimation = () => {
      const now = Date.now();
      const elapsed = now - startTime;

      if (now >= endTime) {
        setDisplayValue(numericValue.toString());
        setIsComplete(true);
        // Completion pop animation
        if (scope.current) {
          animate(scope.current, 
            { scale: [1, 1.15, 1], opacity: [1, 1, 1] }, 
            { duration: 0.4, ease: "easeOut" }
          );
        }
        return;
      }

      if (elapsed < scrambleDuration) {
        // Scramble phase - rapid random numbers with scale jitter
        const randomValue = Math.floor(Math.random() * numericValue * 2);
        setDisplayValue(randomValue.toString());
        if (scope.current) {
          animate(scope.current, 
            { scale: 0.95 + Math.random() * 0.1 }, 
            { duration: 0.05 }
          );
        }
      } else {
        // Count up phase
        const countProgress = (elapsed - scrambleDuration) / (duration * 0.7 * 1000);
        const easedProgress = 1 - Math.pow(1 - countProgress, 3);
        const currentValue = Math.floor(easedProgress * numericValue);
        setDisplayValue(currentValue.toString());
      }

      requestAnimationFrame(runAnimation);
    };

    requestAnimationFrame(runAnimation);
  }, [inView, numericValue, duration, animate, scope]);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {prefix}
      <motion.span 
        ref={scope}
        className="tabular-nums inline-block"
        style={{
          textShadow: isComplete 
            ? `0 0 20px rgba(${color}, 0.6), 0 0 40px rgba(${color}, 0.3)` 
            : "none",
          transition: "text-shadow 0.3s ease",
        }}
      >
        {displayValue}
      </motion.span>
      {suffix}
    </motion.span>
  );
}
