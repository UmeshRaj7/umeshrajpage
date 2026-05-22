import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  /** Preset gradient direction */
  variant?: "primary" | "cyan" | "violet";
}

const variantClasses: Record<string, string> = {
  primary: "text-gradient-primary",
  cyan: "text-gradient-cyan",
  violet:
    "[background:linear-gradient(135deg,#7928CA_0%,#FF0080_100%)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [background-clip:text]",
};

export function GradientText({
  children,
  className,
  variant = "primary",
}: GradientTextProps) {
  return (
    <span className={cn(variantClasses[variant], className)}>
      {children}
    </span>
  );
}
