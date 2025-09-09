import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

export function Tag({ children, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-pill text-xs font-medium transition-colors",
        variant === "default" && "bg-glass-surface text-text-secondary border border-glass-stroke",
        variant === "primary" && "bg-accent-cyan text-white",
        variant === "secondary" && "bg-glass-highlight text-text-primary",
        className
      )}
    >
      {children}
    </span>
  );
}
