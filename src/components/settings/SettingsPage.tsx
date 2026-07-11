"use client";

import { useState } from "react";
import {
  Palette,
  Sparkles,
  User,
  Type,
  LogIn,
  Cloud,
} from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { ThemeCard } from "@/components/settings/ThemeCard";
import { CustomThemeEditor } from "@/components/settings/CustomThemeEditor";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { DEFAULT_THEMES } from "@/lib/themes/defaults";

type SettingsTab = "appearance" | "custom" | "account" | "editor";

const TABS: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "custom", label: "Custom Themes", icon: Sparkles },
  { id: "account", label: "Account", icon: User },
  { id: "editor", label: "Editor", icon: Type },
];

export function SettingsPage() {
  const [tab, setTab] = useState<SettingsTab>("appearance");
  const activeThemeId = useSettingsStore((s) => s.activeThemeId);
  const setActiveTheme = useSettingsStore((s) => s.setActiveTheme);
  const customThemes = useSettingsStore((s) => s.customThemes);
  const displayName = useSettingsStore((s) => s.displayName);
  const setDisplayName = useSettingsStore((s) => s.setDisplayName);
  const editorFontSize = useSettingsStore((s) => s.editorFontSize);
  const setEditorFontSize = useSettingsStore((s) => s.setEditorFontSize);

  return (
    <div className="min-h-screen app-mesh">
      <AppHeader
        title="Settings"
        subtitle="Personalize your writing studio"
        backHref="/"
        backLabel="Dashboard"
      />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar nav */}
          <nav className="lg:w-52 shrink-0">
            <ul className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
              {TABS.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    onClick={() => setTab(id)}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
                      tab === id
                        ? "bg-accent-muted text-accent"
                        : "text-fg-muted hover:text-fg hover:bg-surface"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {tab === "appearance" && (
              <section className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-fg">Appearance</h2>
                  <p className="text-fg-muted mt-1">
                    Choose a color theme for your workspace. Changes apply instantly.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {DEFAULT_THEMES.map((theme) => (
                    <ThemeCard
                      key={theme.id}
                      theme={theme}
                      active={activeThemeId === theme.id}
                      onSelect={() => setActiveTheme(theme.id)}
                    />
                  ))}
                  {customThemes.map((theme) => (
                    <ThemeCard
                      key={theme.id}
                      theme={theme}
                      active={activeThemeId === theme.id}
                      onSelect={() => setActiveTheme(theme.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {tab === "custom" && (
              <section className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-fg">Custom Themes</h2>
                  <p className="text-fg-muted mt-1">
                    Build your own color palette. Saved locally until you create an account.
                  </p>
                </div>
                <CustomThemeEditor />
              </section>
            )}

            {tab === "account" && (
              <section className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-fg">Account</h2>
                  <p className="text-fg-muted mt-1">
                    Sign in to sync projects, themes, and settings across devices.
                  </p>
                </div>

                {/* Sign-in CTA placeholder */}
                <div className="rounded-2xl border border-accent/20 bg-accent-muted p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                    <Cloud className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-fg">Cloud sync coming soon</h3>
                    <p className="text-sm text-fg-muted mt-1">
                      Create an account to save your scripts and themes in the cloud.
                      We&apos;ll build the login page next.
                    </p>
                  </div>
                  <Button variant="secondary" disabled className="opacity-60">
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Button>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-5">
                  <h3 className="font-medium text-fg">Profile</h3>
                  <Input
                    id="display-name"
                    label="Display Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name"
                  />
                  <Input
                    id="email"
                    label="Email"
                    value=""
                    disabled
                    placeholder="Available after sign-in"
                  />
                  <p className="text-xs text-fg-subtle">
                    Your display name is saved locally on this device for now.
                  </p>
                </div>
              </section>
            )}

            {tab === "editor" && (
              <section className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-fg">Editor</h2>
                  <p className="text-fg-muted mt-1">
                    Customize your script writing experience.
                  </p>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-4">
                  <h3 className="font-medium text-fg">Script Font Size</h3>
                  <div className="flex gap-2">
                    {(["sm", "md", "lg"] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setEditorFontSize(size)}
                        className={cn(
                          "flex-1 py-3 rounded-xl border text-sm font-medium transition-colors",
                          editorFontSize === size
                            ? "border-accent bg-accent-muted text-accent"
                            : "border-border-subtle text-fg-muted hover:bg-surface-hover"
                        )}
                      >
                        {size === "sm" ? "Small" : size === "md" ? "Medium" : "Large"}
                      </button>
                    ))}
                  </div>
                  <div
                    className="rounded-xl border border-border-subtle p-6 font-mono text-center"
                    style={{
                      fontSize:
                        editorFontSize === "sm"
                          ? "13px"
                          : editorFontSize === "lg"
                          ? "17px"
                          : "15px",
                    }}
                  >
                    <p className="script-scene-heading uppercase font-bold">
                      INT. COFFEE SHOP - DAY
                    </p>
                    <p className="script-action mt-2">
                      A writer sips coffee, fingers poised over the keyboard.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
