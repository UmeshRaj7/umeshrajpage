import { cn } from "@/lib/utils";

export type AmbientGlowVariant = "cyan" | "violet" | "mixed";

interface AmbientGlowProps {
  /** Variant controls the color of the glow orb */
  variant?: AmbientGlowVariant;
  /**
   * Size + position of the orb — pass Tailwind classes here.
   * e.g. "w-[600px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
   */
  className?: string;
}

const variantClass: Record<AmbientGlowVariant, string> = {
  cyan:   "ambient-glow-cyan",
  violet: "ambient-glow-violet",
  mixed:  "ambient-glow-mixed",
};

/**
 * Decorative ambient glow orb for section backgrounds.
 * Always `position: absolute` — place inside a `relative` container.
 *
 * ```tsx
 * <div className="relative overflow-hidden">
 *   <AmbientGlow variant="cyan" className="w-[600px] h-[400px] top-0 left-1/2 -translate-x-1/2" />
 *   <div className="relative z-10">content</div>
 * </div>
 * ```
 */
export function AmbientGlow({ variant = "cyan", className }: AmbientGlowProps) {
  return (
    <div
      className={cn(
        "absolute rounded-full pointer-events-none",
        variantClass[variant],
        className
      )}
      aria-hidden="true"
    />
  );
}
