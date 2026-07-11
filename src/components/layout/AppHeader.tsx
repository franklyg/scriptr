import Link from "next/link";
import { PenLine, Settings } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function AppHeader({
  title = "Scriptr",
  subtitle,
  backHref,
  backLabel,
  actions,
  className,
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b border-border-subtle glass-panel",
        className
      )}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {backHref && (
            <Link href={backHref}>
              <Button variant="ghost" size="sm">
                ← {backLabel ?? "Back"}
              </Button>
            </Link>
          )}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-105 transition-transform">
              <PenLine className="w-5 h-5 text-accent-fg" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display text-xl text-fg leading-tight">{title}</h1>
              {subtitle && (
                <p className="text-xs text-fg-subtle truncate">{subtitle}</p>
              )}
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {actions}
          <Link href="/settings">
            <Button variant="ghost" size="sm" aria-label="Settings">
              <Settings className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
