import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  /** Show the leading accent line */
  showLine?: boolean;
  /** Accent color variant */
  variant?: "cyan" | "violet";
}

export function SectionLabel({
  children,
  className,
  showLine = true,
  variant = "cyan",
}: SectionLabelProps) {
  const lineColor = variant === "violet" ? "bg-[var(--brand-accent-violet)]" : "bg-[var(--brand-accent)]";
  const textColor =
    variant === "violet" ? "text-[var(--brand-accent-violet)]" : "text-[var(--brand-accent)]";

  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-2",
        textColor,
        className
      )}
    >
      {showLine && (
        <span
          className={cn("inline-block h-px w-6 shrink-0", lineColor)}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
