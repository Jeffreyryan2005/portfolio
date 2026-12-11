export interface AccentTheme {
  id: "cyan" | "violet" | "emerald" | "amber";
  name: string;
  primary: string;
  secondary: string;
  rgb: string;
}

export const ACCENT_THEMES: AccentTheme[] = [
  {
    id: "cyan",
    name: "Cyan",
    primary: "#22d3ee",
    secondary: "#8b5cf6",
    rgb: "34 211 238",
  },
  {
    id: "violet",
    name: "Violet",
    primary: "#a78bfa",
    secondary: "#38bdf8",
    rgb: "167 139 250",
  },
  {
    id: "emerald",
    name: "Emerald",
    primary: "#34d399",
    secondary: "#06b6d4",
    rgb: "52 211 153",
  },
  {
    id: "amber",
    name: "Amber",
    primary: "#fbbf24",
    secondary: "#fb7185",
    rgb: "251 191 36",
  },
];

export function applyAccentTheme(theme: AccentTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--accent-primary", theme.primary);
  root.style.setProperty("--accent-secondary", theme.secondary);
  root.style.setProperty("--accent-rgb", theme.rgb);
}
