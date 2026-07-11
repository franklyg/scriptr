import type { ElementType } from "@/types";

export interface FormatShortcut {
  type: ElementType;
  keys: string[];
  digit?: string;
}

export const FORMAT_SHORTCUTS: FormatShortcut[] = [
  { type: "scene-heading", keys: ["⌘1", "Ctrl+1"], digit: "1" },
  { type: "action", keys: ["⌘2", "Ctrl+2"], digit: "2" },
  { type: "character", keys: ["⌘3", "Ctrl+3"], digit: "3" },
  { type: "dialogue", keys: ["⌘4", "Ctrl+4"], digit: "4" },
  { type: "parenthetical", keys: ["⌘5", "Ctrl+5"], digit: "5" },
  { type: "transition", keys: ["⌘6", "Ctrl+6"], digit: "6" },
];

const DIGIT_TO_TYPE: Record<string, ElementType> = Object.fromEntries(
  FORMAT_SHORTCUTS.map((s) => [s.digit!, s.type])
) as Record<string, ElementType>;

export function getTypeFromKeyboardEvent(e: KeyboardEvent): ElementType | null {
  if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return null;
  return DIGIT_TO_TYPE[e.key] ?? null;
}

export function getModifierKey(): string {
  if (typeof navigator === "undefined") return "⌘";
  return /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl+";
}

export function formatShortcutLabel(digit: string): string {
  return `${getModifierKey()}${digit}`;
}
