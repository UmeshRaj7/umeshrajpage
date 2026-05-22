import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  /** Fade the grid into the background at the bottom */
  fadeBottom?: boolean;
  /** Fade the grid into the background at the top */
  fadeTop?: boolean;
  /** Dot pattern instead of grid lines */
  dots?: boolean;
}

export function GridBackground({
  className,
  children,
  fadeBottom = true,
  fadeTop = false,
  dots = false,
}: GridBackgroundProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Pattern layer */}
      <div
        className={cn(
          "absolute inset-0 opacity-35",
          dots ? "dot-pattern" : "grid-pattern"
        )}
        aria-hidden="true"
      />

      {/* Fade overlay — bottom */}
      {fadeBottom && (
        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--brand-bg)] to-transparent pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Fade overlay — top */}
      {fadeTop && (
        <div
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--brand-bg)] to-transparent pointer-events-none"
          aria-hidden="true"
        />
      )}

      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
