import type { Theme, ThemeColors } from "@/types/theme";

function c(partial: Partial<ThemeColors> & Pick<ThemeColors, "bg" | "accent" | "text">): ThemeColors {
  return {
    bgSubtle: partial.bgSubtle ?? adjust(partial.bg, 8),
    surface: partial.surface ?? adjust(partial.bg, 12),
    surfaceHover: partial.surfaceHover ?? adjust(partial.bg, 18),
    surfaceActive: partial.surfaceActive ?? adjust(partial.bg, 22),
    border: partial.border ?? adjust(partial.bg, 28),
    borderSubtle: partial.borderSubtle ?? adjust(partial.bg, 20),
    textMuted: partial.textMuted ?? mix(partial.text, partial.bg, 0.45),
    textSubtle: partial.textSubtle ?? mix(partial.text, partial.bg, 0.65),
    accentHover: partial.accentHover ?? adjust(partial.accent, 15),
    accentMuted: partial.accentMuted ?? `${partial.accent}22`,
    accentText: partial.accentText ?? (isLight(partial.bg) ? partial.bg : "#0a0a0a"),
    scriptHeading: partial.scriptHeading ?? partial.text,
    scriptAction: partial.scriptAction ?? mix(partial.text, partial.bg, 0.2),
    scriptCharacter: partial.scriptCharacter ?? mix(partial.text, partial.bg, 0.1),
    scriptDialogue: partial.scriptDialogue ?? mix(partial.text, partial.bg, 0.05),
    scriptParenthetical: partial.scriptParenthetical ?? mix(partial.text, partial.bg, 0.35),
    scriptTransition: partial.scriptTransition ?? mix(partial.text, partial.bg, 0.15),
    success: partial.success ?? "#34d399",
    danger: partial.danger ?? "#f87171",
    gradientFrom: partial.gradientFrom ?? partial.accent,
    gradientVia: partial.gradientVia ?? mix(partial.accent, partial.bg, 0.7),
    gradientTo: partial.gradientTo ?? partial.bg,
    glow: partial.glow ?? `${partial.accent}33`,
    ...partial,
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`;
}

function adjust(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const factor = amount / 100;
  if (isLight(hex)) {
    return rgbToHex(r - r * factor * 0.15, g - g * factor * 0.15, b - b * factor * 0.15);
  }
  return rgbToHex(r + (255 - r) * factor * 0.12, g + (255 - g) * factor * 0.12, b + (255 - b) * factor * 0.12);
}

function mix(c1: string, c2: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

function isLight(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

export const DEFAULT_THEMES: Theme[] = [
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    description: "Classic dark studio with warm amber accents",
    colors: c({ bg: "#09090b", accent: "#f59e0b", text: "#fafafa" }),
  },
  {
    id: "noir-script",
    name: "Noir Script",
    description: "High-contrast black & white film aesthetic",
    colors: c({
      bg: "#0c0c0c",
      accent: "#e4e4e7",
      text: "#fafafa",
      accentText: "#0c0c0c",
      gradientFrom: "#52525b",
      gradientVia: "#18181b",
    }),
  },
  {
    id: "ocean-draft",
    name: "Ocean Draft",
    description: "Deep blue tones inspired by night shoots",
    colors: c({
      bg: "#0a0f1a",
      accent: "#22d3ee",
      text: "#e0f2fe",
      accentText: "#0a0f1a",
      gradientFrom: "#0891b2",
      gradientVia: "#0c1929",
    }),
  },
  {
    id: "forest-stage",
    name: "Forest Stage",
    description: "Rich greens for theatrical writing",
    colors: c({
      bg: "#0a120e",
      accent: "#4ade80",
      text: "#ecfdf5",
      accentText: "#052e16",
      gradientFrom: "#16a34a",
      gradientVia: "#0a120e",
    }),
  },
  {
    id: "velvet-rose",
    name: "Velvet Rose",
    description: "Creative purple tones for bold storytellers",
    colors: c({
      bg: "#110a14",
      accent: "#e879f9",
      text: "#fdf4ff",
      accentText: "#2e1065",
      gradientFrom: "#a855f7",
      gradientVia: "#110a14",
    }),
  },
  {
    id: "sunset-write",
    name: "Sunset Write",
    description: "Warm coral and ember tones",
    colors: c({
      bg: "#140a0a",
      accent: "#fb923c",
      text: "#fff7ed",
      accentText: "#431407",
      gradientFrom: "#ea580c",
      gradientVia: "#140a0a",
    }),
  },
  {
    id: "paper-light",
    name: "Paper Light",
    description: "Warm cream paper for daytime writing",
    colors: c({
      bg: "#f5f0e8",
      bgSubtle: "#ebe4d8",
      surface: "#ffffff",
      surfaceHover: "#faf7f2",
      surfaceActive: "#f0ebe3",
      border: "#d6cfc4",
      borderSubtle: "#e8e2d9",
      accent: "#b45309",
      accentHover: "#92400e",
      accentMuted: "#b4530922",
      accentText: "#ffffff",
      text: "#292524",
      textMuted: "#78716c",
      textSubtle: "#a8a29e",
      scriptHeading: "#1c1917",
      scriptAction: "#44403c",
      scriptCharacter: "#292524",
      scriptDialogue: "#292524",
      scriptParenthetical: "#78716c",
      scriptTransition: "#57534e",
      gradientFrom: "#d97706",
      gradientVia: "#f5f0e8",
      gradientTo: "#f5f0e8",
      glow: "#b4530922",
    }),
  },
  {
    id: "studio-light",
    name: "Studio Light",
    description: "Clean professional light workspace",
    colors: c({
      bg: "#f8fafc",
      bgSubtle: "#f1f5f9",
      surface: "#ffffff",
      surfaceHover: "#f8fafc",
      surfaceActive: "#f1f5f9",
      border: "#e2e8f0",
      borderSubtle: "#f1f5f9",
      accent: "#6366f1",
      accentHover: "#4f46e5",
      accentMuted: "#6366f122",
      accentText: "#ffffff",
      text: "#0f172a",
      textMuted: "#64748b",
      textSubtle: "#94a3b8",
      scriptHeading: "#0f172a",
      scriptAction: "#334155",
      scriptCharacter: "#1e293b",
      scriptDialogue: "#1e293b",
      scriptParenthetical: "#64748b",
      scriptTransition: "#475569",
      gradientFrom: "#818cf8",
      gradientVia: "#f8fafc",
      gradientTo: "#f8fafc",
      glow: "#6366f122",
    }),
  },
];

export const DEFAULT_THEME_ID = "midnight-gold";

export function createCustomTheme(name: string, baseColors: Partial<ThemeColors>): Theme {
  const colors = c({
    bg: baseColors.bg ?? "#09090b",
    accent: baseColors.accent ?? "#f59e0b",
    text: baseColors.text ?? "#fafafa",
    ...baseColors,
  });
  return {
    id: `custom-${Date.now()}`,
    name,
    description: "Custom theme",
    isCustom: true,
    colors,
  };
}
