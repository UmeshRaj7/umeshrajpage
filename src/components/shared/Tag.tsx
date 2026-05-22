import { cn } from "@/lib/utils";

export type TagVariant = "default" | "accent" | "violet" | "subtle";
export type TagSize = "sm" | "md";

interface TagProps {
  children: React.ReactNode;
  className?: string;
  variant?: TagVariant;
  size?: TagSize;
}

const variantClasses: Record<TagVariant, string> = {
  default:
    "border-[var(--brand-border)] text-[var(--brand-text-secondary)] bg-[rgba(22,32,51,0.5)]",
  accent:
    "border-[rgba(0,198,255,0.22)] text-[var(--brand-accent)] bg-[rgba(0,198,255,0.06)]",
  violet:
    "border-[rgba(121,40,202,0.22)] text-[var(--brand-accent-violet)] bg-[rgba(121,40,202,0.06)]",
  subtle:
    "border-transparent text-[var(--brand-text-muted)] bg-[var(--brand-surface)]",
};

const sizeClasses: Record<TagSize, string> = {
  sm: "px-2.5 py-0.5 text-[0.68rem] tracking-wide",
  md: "px-3 py-1 text-xs tracking-wide",
};

export function Tag({
  children,
  className,
  variant = "default",
  size = "sm",
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-mono transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
