"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ThemeColorKey } from "@/types/theme";
import { EDITABLE_THEME_KEYS } from "@/types/theme";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useSettingsStore } from "@/store/useSettingsStore";

const COLOR_LABELS: Record<ThemeColorKey, string> = {
  bg: "Background",
  bgSubtle: "Background Subtle",
  surface: "Surface",
  surfaceHover: "Surface Hover",
  surfaceActive: "Surface Active",
  border: "Border",
  borderSubtle: "Border Subtle",
  text: "Text",
  textMuted: "Text Muted",
  textSubtle: "Text Subtle",
  accent: "Accent",
  accentHover: "Accent Hover",
  accentMuted: "Accent Muted",
  accentText: "Accent Text",
  scriptHeading: "Script Heading",
  scriptAction: "Script Action",
  scriptCharacter: "Script Character",
  scriptDialogue: "Script Dialogue",
  scriptParenthetical: "Script Parenthetical",
  scriptTransition: "Script Transition",
  success: "Success",
  danger: "Danger",
  gradientFrom: "Gradient From",
  gradientVia: "Gradient Via",
  gradientTo: "Gradient To",
  glow: "Glow",
};

export function CustomThemeEditor() {
  const addCustomTheme = useSettingsStore((s) => s.addCustomTheme);
  const deleteCustomTheme = useSettingsStore((s) => s.deleteCustomTheme);
  const setActiveTheme = useSettingsStore((s) => s.setActiveTheme);
  const customThemes = useSettingsStore((s) => s.customThemes);
  const activeThemeId = useSettingsStore((s) => s.activeThemeId);

  const [name, setName] = useState("My Theme");
  const [colors, setColors] = useState({
    bg: "#0f0f12",
    surface: "#1a1a1f",
    accent: "#8b5cf6",
    text: "#f4f4f5",
    textMuted: "#a1a1aa",
  });

  const handleCreate = () => {
    if (!name.trim()) return;
    const id = addCustomTheme(name.trim(), colors);
    setActiveTheme(id);
    setName("My Theme");
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-5">
        <div>
          <h3 className="font-medium text-fg">Create Custom Theme</h3>
          <p className="text-sm text-fg-muted mt-1">
            Pick your core colors — we&apos;ll derive the rest automatically.
          </p>
        </div>

        <Input
          id="theme-name"
          label="Theme Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Studio Theme"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {EDITABLE_THEME_KEYS.map((key) => (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-medium text-fg-muted">
                {COLOR_LABELS[key]}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={colors[key as keyof typeof colors] ?? "#000000"}
                  onChange={(e) =>
                    setColors((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-10 h-10 rounded-lg border border-border cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={colors[key as keyof typeof colors] ?? ""}
                  onChange={(e) =>
                    setColors((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="flex-1 px-2 py-1.5 rounded-lg bg-bg-subtle border border-border-subtle text-xs text-fg font-mono"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Live preview */}
        <div
          className="rounded-xl border border-border-subtle p-4 flex items-center gap-4"
          style={{ backgroundColor: colors.bg }}
        >
          <div
            className="flex-1 rounded-lg p-3 border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.textMuted + "44",
            }}
          >
            <p style={{ color: colors.text }} className="text-sm font-medium">
              Preview
            </p>
            <p style={{ color: colors.textMuted }} className="text-xs mt-1">
              Script writing workspace
            </p>
            <button
              className="mt-3 px-3 py-1 rounded-md text-xs font-medium"
              style={{ backgroundColor: colors.accent, color: "#0a0a0a" }}
            >
              Accent Button
            </button>
          </div>
        </div>

        <Button onClick={handleCreate} disabled={!name.trim()}>
          <Plus className="w-4 h-4" />
          Save Custom Theme
        </Button>
      </div>

      {customThemes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-fg-muted uppercase tracking-wider">
            Your Custom Themes
          </h3>
          <div className="space-y-2">
            {customThemes.map((theme) => (
              <div
                key={theme.id}
                className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {[theme.colors.bg, theme.colors.accent, theme.colors.text].map(
                      (c, i) => (
                        <div
                          key={i}
                          className="w-5 h-5 rounded-md border border-border-subtle"
                          style={{ backgroundColor: c }}
                        />
                      )
                    )}
                  </div>
                  <span className="text-sm text-fg">{theme.name}</span>
                  {activeThemeId === theme.id && (
                    <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                      Active
                    </span>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (confirm(`Delete "${theme.name}"?`)) {
                      deleteCustomTheme(theme.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
