"use client";

import { useScroll, useSpring, MotionValue } from "framer-motion";

interface UseScrollProgressReturn {
  scrollYProgress: MotionValue<number>;
  smoothProgress: MotionValue<number>;
}

export function useScrollProgress(): UseScrollProgressReturn {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return { scrollYProgress, smoothProgress };
}
