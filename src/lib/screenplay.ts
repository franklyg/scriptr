import type { ElementType } from "@/types";
import { ELEMENT_ORDER } from "@/types";

const SCENE_HEADING_RE =
  /^(INT\.|EXT\.|INT\/EXT\.|I\/E\.|EST\.)/i;
const TRANSITION_RE =
  /^(FADE IN:|FADE OUT\.|CUT TO:|DISSOLVE TO:|SMASH CUT TO:)/i;

export function detectElementType(
  content: string,
  currentType?: ElementType
): ElementType {
  const trimmed = content.trim();

  if (!trimmed) return currentType ?? "action";

  // Unambiguous patterns always apply
  if (SCENE_HEADING_RE.test(trimmed)) return "scene-heading";
  if (TRANSITION_RE.test(trimmed)) return "transition";
  if (trimmed.startsWith("(") && trimmed.endsWith(")")) return "parenthetical";

  // Preserve the user's selected format while typing
  if (currentType) {
    switch (currentType) {
      case "scene-heading":
        return "scene-heading";
      case "action":
        if (isCharacterName(trimmed)) return "character";
        return "action";
      case "character":
        return "character";
      case "dialogue":
        if (trimmed.startsWith("(")) return "parenthetical";
        return "dialogue";
      case "parenthetical":
        return "parenthetical";
      case "transition":
        return "transition";
    }
  }

  return currentType ?? "action";
}

function isCharacterName(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length > 40) return false;
  if (!/^[A-Z]/.test(trimmed)) return false;
  if (/[.!?]$/.test(trimmed) && trimmed.split(" ").length > 3) return false;
  const upperRatio =
    (trimmed.replace(/[^a-zA-Z]/g, "").match(/[A-Z]/g)?.length ?? 0) /
    Math.max(trimmed.replace(/[^a-zA-Z]/g, "").length, 1);
  return upperRatio > 0.7;
}

export function getNextElementType(current: ElementType): ElementType {
  const idx = ELEMENT_ORDER.indexOf(current);
  return ELEMENT_ORDER[(idx + 1) % ELEMENT_ORDER.length];
}

export function getNextTypeOnEnter(current: ElementType): ElementType {
  switch (current) {
    case "scene-heading":
      return "action";
    case "character":
      return "dialogue";
    case "dialogue":
      return "action";
    case "parenthetical":
      return "dialogue";
    case "transition":
      return "scene-heading";
    default:
      return "action";
  }
}

export function autoFormatContent(type: ElementType, content: string): string {
  switch (type) {
    case "scene-heading":
      return content.toUpperCase();
    case "character":
      return content.toUpperCase().replace(/\s*\(.*\)\s*$/, "");
    case "transition":
      return content.toUpperCase();
    default:
      return content;
  }
}
