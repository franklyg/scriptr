"use client";

import { create } from "zustand";
import type { Theme, UserSettings } from "@/types/theme";
import { DEFAULT_THEMES, DEFAULT_THEME_ID, createCustomTheme } from "@/lib/themes/defaults";
import { applyTheme } from "@/lib/themes/apply";
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from "@/lib/settings-storage";

interface SettingsState extends UserSettings {
  hydrated: boolean;
  hydrate: () => void;
  setActiveTheme: (themeId: string) => void;
  addCustomTheme: (name: string, colors: Partial<Theme["colors"]>) => string;
  updateCustomTheme: (themeId: string, updates: Partial<Pick<Theme, "name" | "colors">>) => void;
  deleteCustomTheme: (themeId: string) => void;
  setDisplayName: (name: string) => void;
  setEditorFontSize: (size: UserSettings["editorFontSize"]) => void;
  getAllThemes: () => Theme[];
  getActiveTheme: () => Theme;
}

function persist(state: SettingsState) {
  saveSettings({
    activeThemeId: state.activeThemeId,
    customThemes: state.customThemes,
    displayName: state.displayName,
    editorFontSize: state.editorFontSize,
  });
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,
  hydrated: false,

  hydrate: () => {
    const settings = loadSettings();
    set({ ...settings, hydrated: true });
    const theme =
      [...DEFAULT_THEMES, ...settings.customThemes].find(
        (t) => t.id === settings.activeThemeId
      ) ?? DEFAULT_THEMES[0];
    applyTheme(theme);
  },

  setActiveTheme: (themeId) => {
    set({ activeThemeId: themeId });
    persist(get());
    const theme = get().getAllThemes().find((t) => t.id === themeId);
    if (theme) applyTheme(theme);
  },

  addCustomTheme: (name, colors) => {
    const theme = createCustomTheme(name, colors);
    set((s) => ({ customThemes: [...s.customThemes, theme] }));
    persist(get());
    return theme.id;
  },

  updateCustomTheme: (themeId, updates) => {
    set((s) => ({
      customThemes: s.customThemes.map((t) =>
        t.id === themeId ? { ...t, ...updates, colors: { ...t.colors, ...updates.colors } } : t
      ),
    }));
    persist(get());
    if (get().activeThemeId === themeId) {
      applyTheme(get().getActiveTheme());
    }
  },

  deleteCustomTheme: (themeId) => {
    set((s) => ({
      customThemes: s.customThemes.filter((t) => t.id !== themeId),
      activeThemeId:
        s.activeThemeId === themeId ? DEFAULT_THEME_ID : s.activeThemeId,
    }));
    persist(get());
    applyTheme(get().getActiveTheme());
  },

  setDisplayName: (name) => {
    set({ displayName: name });
    persist(get());
  },

  setEditorFontSize: (size) => {
    set({ editorFontSize: size });
    persist(get());
  },

  getAllThemes: () => [...DEFAULT_THEMES, ...get().customThemes],

  getActiveTheme: () => {
    const { activeThemeId, customThemes } = get();
    return (
      [...DEFAULT_THEMES, ...customThemes].find((t) => t.id === activeThemeId) ??
      DEFAULT_THEMES[0]
    );
  },
}));
