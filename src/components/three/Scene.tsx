"use client";

import { Suspense, lazy } from "react";
import { cn } from "@/lib/utils";

// Lazy-load the WebGL canvas so it never blocks the critical render path
const ParticleField = lazy(() =>
  import("./ParticleField").then((m) => ({ default: m.ParticleField }))
);

function SceneFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0",
        "bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(0,198,255,0.04),transparent)]",
        className
      )}
      aria-hidden="true"
    />
  );
}

interface SceneProps {
  className?: string;
}

/**
 * Drop-in Three.js scene wrapper.
 * Lazily loads the WebGL context and gracefully falls back to a CSS radial glow.
 */
export function Scene({ className }: SceneProps) {
  return (
    <div className={cn("pointer-events-none select-none", className)} aria-hidden="true">
      <Suspense fallback={<SceneFallback />}>
        <ParticleField />
      </Suspense>
    </div>
  );
}
