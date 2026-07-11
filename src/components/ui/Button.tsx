import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-50 disabled:cursor-not-allowed",
        variant === "primary" &&
          "bg-accent text-accent-fg hover:bg-accent-hover shadow-md shadow-accent/20 hover:shadow-lg hover:shadow-accent/25 active:scale-[0.98]",
        variant === "secondary" &&
          "bg-surface text-fg border border-border hover:bg-surface-hover hover:border-border",
        variant === "ghost" &&
          "text-fg-muted hover:text-fg hover:bg-surface",
        variant === "danger" &&
          "text-danger hover:bg-danger/10",
        size === "sm" && "px-3 py-1.5 text-sm",
        size === "md" && "px-4 py-2 text-sm",
        size === "lg" && "px-6 py-3 text-base",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
