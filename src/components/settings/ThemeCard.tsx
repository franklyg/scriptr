"use client";

import type { Theme } from "@/types/theme";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeCardProps {
  theme: Theme;
  active: boolean;
  onSelect: () => void;
}

export function ThemeCard({ theme, active, onSelect }: ThemeCardProps) {
  const { colors } = theme;
  const swatches = [colors.bg, colors.surface, colors.accent, colors.text];

  return (
    <button
      onClick={onSelect}
      className={cn(
        "group relative text-left rounded-2xl border p-4 transition-all card-glow",
        active
          ? "border-accent bg-accent-muted ring-1 ring-accent/30"
          : "border-border-subtle bg-surface hover:bg-surface-hover"
      )}
    >
      <div className="flex gap-1.5 mb-3">
        {swatches.map((color, i) => (
          <div
            key={i}
            className="h-8 flex-1 rounded-lg border border-border-subtle first:rounded-l-xl last:rounded-r-xl"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-medium text-fg text-sm">{theme.name}</h3>
          {theme.description && (
            <p className="text-xs text-fg-subtle mt-0.5 line-clamp-2">
              {theme.description}
            </p>
          )}
          {theme.isCustom && (
            <span className="inline-block mt-1.5 text-[10px] uppercase tracking-wider text-accent font-semibold">
              Custom
            </span>
          )}
        </div>
        {active && (
          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-accent-fg" />
          </div>
        )}
      </div>
    </button>
  );
}
