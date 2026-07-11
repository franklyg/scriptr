import type { Theme, ThemeColors } from "@/types/theme";

const CSS_VAR_MAP: Record<keyof ThemeColors, string> = {
  bg: "--theme-bg",
  bgSubtle: "--theme-bg-subtle",
  surface: "--theme-surface",
  surfaceHover: "--theme-surface-hover",
  surfaceActive: "--theme-surface-active",
  border: "--theme-border",
  borderSubtle: "--theme-border-subtle",
  text: "--theme-text",
  textMuted: "--theme-text-muted",
  textSubtle: "--theme-text-subtle",
  accent: "--theme-accent",
  accentHover: "--theme-accent-hover",
  accentMuted: "--theme-accent-muted",
  accentText: "--theme-accent-text",
  scriptHeading: "--theme-script-heading",
  scriptAction: "--theme-script-action",
  scriptCharacter: "--theme-script-character",
  scriptDialogue: "--theme-script-dialogue",
  scriptParenthetical: "--theme-script-parenthetical",
  scriptTransition: "--theme-script-transition",
  success: "--theme-success",
  danger: "--theme-danger",
  gradientFrom: "--theme-gradient-from",
  gradientVia: "--theme-gradient-via",
  gradientTo: "--theme-gradient-to",
  glow: "--theme-glow",
};

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const [key, cssVar] of Object.entries(CSS_VAR_MAP)) {
    root.style.setProperty(cssVar, theme.colors[key as keyof ThemeColors]);
  }
  root.setAttribute("data-theme", theme.id);
}
