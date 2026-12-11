import type { ThemeRegistration } from "shiki";
import { bundledThemes } from "shiki";
import amber from "../themes/amber-theme.json" with { type: "json" };
import catalog from "../themes/catalog.json" with { type: "json" };
import claudeDark from "../themes/claude-dark-theme.json" with { type: "json" };
import claudeLight from "../themes/claude-light-theme.json" with { type: "json" };
import eclipsa from "../themes/eclipsa-theme.json" with { type: "json" };
import limeDark from "../themes/lime-dark-theme.json" with { type: "json" };
import limeLight from "../themes/lime-light-theme.json" with { type: "json" };
import monoDark from "../themes/mono-dark-theme.json" with { type: "json" };
import monoLight from "../themes/mono-light-theme.json" with { type: "json" };

export type Mode = "light" | "dark";

/** The colors of the window around the code, read from each theme ahead of time. */
export interface FrameColors {
  page: string;
  surface: string;
  border: string;
  accentDim: string;
  tabBar: string;
  tabActive: string;
  statusBarBg: string;
  statusBarText: string;
}

/** Themes that ship as files in this package, under their Shiki names. */
const LOCAL_THEMES: Record<string, ThemeRegistration> = {
  "Mono Light": monoLight as unknown as ThemeRegistration,
  "Mono Dark": monoDark as unknown as ThemeRegistration,
  "Lime Light": limeLight as unknown as ThemeRegistration,
  "Lime Dark": limeDark as unknown as ThemeRegistration,
  Eclipsa: eclipsa as unknown as ThemeRegistration,
  Amber: amber as unknown as ThemeRegistration,
  "Claude Light": claudeLight as unknown as ThemeRegistration,
  "Claude Dark": claudeDark as unknown as ThemeRegistration,
};

interface ThemeFamily {
  /** What people type after `--theme`. */
  id: string;
  /** Shown by `shully themes`. */
  label: string;
  /** Shiki theme names. A family with only `dark` looks the same in both modes. */
  light?: string;
  dark: string;
}

/**
 * The themes people pick from, in the order `shully themes` lists them. A
 * family with both modes follows `--mode`; its variants (`mono-light`) pick
 * one directly.
 */
export const THEME_FAMILIES: ThemeFamily[] = [
  { id: "mono", label: "Mono", light: "Mono Light", dark: "Mono Dark" },
  { id: "lime", label: "Lime", light: "Lime Light", dark: "Lime Dark" },
  { id: "eclipsa", label: "Eclipsa", dark: "Eclipsa" },
  { id: "amber", label: "Amber", dark: "Amber" },
  { id: "github", label: "GitHub", light: "github-light", dark: "github-dark" },
  { id: "catppuccin", label: "Catppuccin", light: "catppuccin-latte", dark: "catppuccin-mocha" },
  { id: "rose-pine", label: "Rosé Pine", light: "rose-pine-dawn", dark: "rose-pine" },
  { id: "vitesse", label: "Vitesse", light: "vitesse-light", dark: "vitesse-dark" },
  { id: "one", label: "One", light: "one-light", dark: "one-dark-pro" },
  { id: "claude", label: "Claude", light: "Claude Light", dark: "Claude Dark" },
  { id: "dracula", label: "Dracula", dark: "dracula" },
  { id: "nord", label: "Nord", dark: "nord" },
];

/** "Lime Dark" and "one-dark-pro" as people type them: `lime-dark`, `one-dark-pro`. */
function slug(shikiName: string) {
  return shikiName.toLowerCase().replace(/\s+/g, "-");
}

export interface ResolvedTheme {
  /** The family's id, or the variant's when one was picked directly. */
  id: string;
  label: string;
  /** The Shiki theme name. */
  shikiName: string;
  mode: Mode;
  colors: FrameColors;
}

/** Every value `--theme` accepts: families first, then their variants. */
export function themeIds(): string[] {
  const variants = THEME_FAMILIES.flatMap((family) =>
    family.light ? [slug(family.light), slug(family.dark)] : [],
  );
  return [...THEME_FAMILIES.map((family) => family.id), ...variants];
}

/** A `--theme` value under a `--mode`; `undefined` when no theme has that id. */
export function resolveTheme(id: string, mode: Mode): ResolvedTheme | undefined {
  const wanted = id.toLowerCase();
  for (const family of THEME_FAMILIES) {
    if (family.id === wanted) {
      const shikiName = mode === "light" && family.light ? family.light : family.dark;
      return toResolved(family.id, family.label, shikiName, family.light ? mode : "dark");
    }
    for (const [variantMode, shikiName] of [
      ["light", family.light],
      ["dark", family.dark],
    ] as const) {
      if (family.light && shikiName && slug(shikiName) === wanted) {
        return toResolved(
          slug(shikiName),
          `${family.label} ${variantMode}`,
          shikiName,
          variantMode,
        );
      }
    }
  }
  return undefined;
}

function toResolved(id: string, label: string, shikiName: string, mode: Mode): ResolvedTheme {
  const entry = (catalog as Record<string, { frame: FrameColors }>)[shikiName];
  if (!entry) throw new Error(`The theme catalog has no colors for "${shikiName}".`);
  return { id, label, shikiName, mode, colors: entry.frame };
}

/** The Shiki theme itself, for the highlighter. */
export async function loadShikiTheme(shikiName: string): Promise<ThemeRegistration> {
  const local = LOCAL_THEMES[shikiName];
  if (local) return local;
  const load = bundledThemes[shikiName as keyof typeof bundledThemes];
  if (!load) throw new Error(`Shiki has no theme named "${shikiName}".`);
  return (await load()).default as ThemeRegistration;
}

/** The token colors `shully themes` draws its swatches in. */
export function previewColors(shikiName: string): string[] {
  const entry = (catalog as Record<string, { preview: Record<string, string> }>)[shikiName];
  if (!entry) return [];
  const { keyword, string, name, func } = entry.preview;
  return [keyword, string, name, func].filter((color): color is string => Boolean(color));
}
