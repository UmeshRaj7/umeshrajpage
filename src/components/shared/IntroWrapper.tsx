"use client";

import { CurtainReveal } from "@/components/shared/CurtainReveal";

interface IntroWrapperProps {
  children: React.ReactNode;
}

export function IntroWrapper({ children }: IntroWrapperProps) {
  return (
    <CurtainReveal
      delay={300}
      duration={1500}
    >
      {children}
    </CurtainReveal>
  );
}
