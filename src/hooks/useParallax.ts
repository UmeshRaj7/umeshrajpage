"use client";

import { useRef } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";

interface UseParallaxOptions {
  speed?: number;
  clamp?: boolean;
}

export function useParallax(
  options: UseParallaxOptions = {}
): { ref: React.RefObject<HTMLDivElement | null>; y: MotionValue<string> } {
  const { speed = 0.3, clamp = false } = options;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const distance = 100 * speed;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${distance}px`, `-${distance}px`],
    { clamp }
  );

  return { ref, y };
}
