export interface ThemeColors {
  bg: string;
  bgSubtle: string;
  surface: string;
  surfaceHover: string;
  surfaceActive: string;
  border: string;
  borderSubtle: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  accent: string;
  accentHover: string;
  accentMuted: string;
  accentText: string;
  scriptHeading: string;
  scriptAction: string;
  scriptCharacter: string;
  scriptDialogue: string;
  scriptParenthetical: string;
  scriptTransition: string;
  success: string;
  danger: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  glow: string;
}

export interface Theme {
  id: string;
  name: string;
  description?: string;
  isCustom?: boolean;
  colors: ThemeColors;
}

export interface UserSettings {
  activeThemeId: string;
  customThemes: Theme[];
  displayName: string;
  editorFontSize: "sm" | "md" | "lg";
}

export type ThemeColorKey = keyof ThemeColors;

export const EDITABLE_THEME_KEYS: ThemeColorKey[] = [
  "bg",
  "bgSubtle",
  "surface",
  "accent",
  "text",
  "textMuted",
];
