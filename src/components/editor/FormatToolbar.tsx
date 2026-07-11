"use client";

import { useState, useEffect } from "react";
import { ELEMENT_LABELS } from "@/types";
import type { ElementType } from "@/types";
import { FORMAT_SHORTCUTS, getModifierKey } from "@/lib/shortcuts";
import { cn } from "@/lib/utils";

interface FormatToolbarProps {
  activeType?: ElementType | null;
}

export function FormatToolbar({ activeType }: FormatToolbarProps) {
  const [modKey, setModKey] = useState("⌘");

  useEffect(() => {
    setModKey(getModifierKey());
  }, []);

  return (
    <div className="shrink-0 border-t border-border-subtle bg-bg-subtle px-4 py-2">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1 flex-wrap">
          {FORMAT_SHORTCUTS.map((shortcut) => (
            <span
              key={shortcut.type}
              className={cn(
                "inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] transition-colors",
                activeType === shortcut.type
                  ? "bg-accent-muted text-accent"
                  : "text-fg-subtle"
              )}
            >
              <kbd className="px-1 py-0.5 rounded bg-surface border border-border-subtle text-fg-muted font-mono text-[10px]">
                {modKey}
                {shortcut.digit}
              </kbd>
              <span className="hidden sm:inline">
                {ELEMENT_LABELS[shortcut.type]}
              </span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] text-fg-subtle shrink-0">
          {activeType && (
            <span className="text-accent font-medium">
              {ELEMENT_LABELS[activeType]}
            </span>
          )}
          <span className="hidden md:inline">
            <kbd className="px-1 py-0.5 rounded bg-surface border border-border-subtle text-fg-muted font-mono text-[10px]">
              Tab
            </kbd>{" "}
            cycle
          </span>
          <span className="hidden md:inline">
            <kbd className="px-1 py-0.5 rounded bg-surface border border-border-subtle text-fg-muted font-mono text-[10px]">
              Enter
            </kbd>{" "}
            new line
          </span>
        </div>
      </div>
    </div>
  );
}
