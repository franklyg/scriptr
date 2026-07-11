import type { UserSettings } from "@/types/theme";
import { DEFAULT_THEME_ID } from "@/lib/themes/defaults";

const SETTINGS_KEY = "scriptr-settings";

export const DEFAULT_SETTINGS: UserSettings = {
  activeThemeId: DEFAULT_THEME_ID,
  customThemes: [],
  displayName: "",
  editorFontSize: "md",
};

export function loadSettings(): UserSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
