import { cn } from "@/lib/utils";

export type GlowBorderVariant = "cyan" | "violet" | "mixed";
export type GlowBorderRounded = "lg" | "xl" | "2xl";

interface GlowBorderProps {
  children: React.ReactNode;
  /** Extra classes for the outer wrapper (controls size, position, etc.) */
  className?: string;
  /** Extra classes for the inner content surface */
  innerClassName?: string;
  variant?: GlowBorderVariant;
  rounded?: GlowBorderRounded;
}

const variantClass: Record<GlowBorderVariant, string> = {
  cyan:   "glow-border-cyan",
  violet: "glow-border-violet",
  mixed:  "glow-border-mixed",
};

const outerRounded: Record<GlowBorderRounded, string> = {
  lg:   "rounded-lg",
  xl:   "rounded-xl",
  "2xl": "rounded-2xl",
};

const innerRounded: Record<GlowBorderRounded, string> = {
  lg:   "rounded-[calc(0.5rem-1px)]",
  xl:   "rounded-[calc(0.75rem-1px)]",
  "2xl": "rounded-[calc(1rem-1px)]",
};

/**
 * Wraps children in a 1-px gradient border that glows with the brand accent.
 * Use `.glow-border-{variant}` CSS class as the background on the outer shell.
 *
 * ```tsx
 * <GlowBorder variant="cyan">
 *   <div className="p-6">content</div>
 * </GlowBorder>
 * ```
 */
export function GlowBorder({
  children,
  className,
  innerClassName,
  variant = "cyan",
  rounded = "2xl",
}: GlowBorderProps) {
  return (
    <div
      className={cn(
        "p-px",
        variantClass[variant],
        outerRounded[rounded],
        className
      )}
    >
      <div
        className={cn(
          "glass-card h-full w-full",
          innerRounded[rounded],
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
