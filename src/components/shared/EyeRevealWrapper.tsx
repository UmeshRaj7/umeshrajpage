"use client";

import { EyeReveal } from "@/components/shared/EyeReveal";

interface EyeRevealWrapperProps {
  children: React.ReactNode;
}

export function EyeRevealWrapper({ children }: EyeRevealWrapperProps) {
  return (
    <EyeReveal accentColor="var(--brand-accent)">
      {children}
    </EyeReveal>
  );
}
