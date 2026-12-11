// Reads the colors of the window around the code from each theme, and the
// colors of a few tokens for `shully themes`, into themes/catalog.json.
// `vpx scripts/theme-catalog.ts` writes it; a test checks it is current.
import { createHighlighter, type ThemeRegistration } from "shiki";
import tinycolor from "tinycolor2";
import { loadShikiTheme, THEME_FAMILIES } from "./themes.ts";

export interface FrameColors {
  page: string;
  surface: string;
  border: string;
  accentDim: string;
  tabBar: string;
  tabActive: string;
  statusBarBg: string;
  statusBarText: string;
  highlightMark: string;
  highlightAdd: string;
  highlightRemove: string;
}

export interface PreviewColors {
  keyword: string;
  name: string;
  string: string;
  func: string;
  comment: string;
}

export interface CatalogEntry {
  frame: FrameColors;
  preview: PreviewColors;
}

// Each preview color is the color of one token in this snippet. A comment
// can split at its marker, so it's matched by its first token.
const SAMPLE = `// note
const name = "mono";
greet(name);`;

const SAMPLE_TOKENS: Record<keyof PreviewColors, string> = {
  comment: "//",
  keyword: "const",
  name: "name",
  string: "mono",
  func: "greet",
};

/** Every Shiki theme `--theme` can pick, light first within a family. */
export function catalogThemeNames(): string[] {
  return THEME_FAMILIES.flatMap((family) =>
    family.light ? [family.light, family.dark] : [family.dark],
  );
}

/** Frame and preview colors for every theme. */
export async function buildThemeCatalog(): Promise<Record<string, CatalogEntry>> {
  const names = catalogThemeNames();
  const themes = await Promise.all(names.map(loadShikiTheme));
  const highlighter = await createHighlighter({ themes, langs: ["typescript"] });
  const result: Record<string, CatalogEntry> = {};
  for (const [index, theme] of themes.entries()) {
    const name = names[index]!;
    const { tokens, fg } = highlighter.codeToTokens(SAMPLE, {
      lang: "typescript",
      theme: theme.name!,
    });
    const flat = tokens.flat();
    const colorOf = (text: string) =>
      (flat.find((token) => token.content.includes(text))?.color ?? fg ?? "#888888").toLowerCase();
    const preview = Object.fromEntries(
      Object.entries(SAMPLE_TOKENS).map(([key, text]) => [key, colorOf(text)]),
    ) as unknown as PreviewColors;
    result[name] = { frame: readThemeFrameColors(theme as ThemeLike), preview };
  }
  highlighter.dispose();
  return result;
}

type ThemeLike = Pick<ThemeRegistration, "name"> & {
  colors?: Record<string, string | null>;
  frameColors?: Partial<FrameColors>;
};

export function readThemeFrameColors(theme: ThemeLike): FrameColors {
  const c = theme.colors ?? {};
  const f = theme.frameColors ?? {};

  const colors: FrameColors = {
    page: getColor(c, "editor.background") ?? f.page ?? "#0b0b0a",
    surface: getColor(c, "sideBar.background") ?? f.surface ?? "#121311",
    border:
      firstColor(
        c,
        "editorGroupHeader.border",
        "sideBar.border",
        "tab.border",
        "editorGroup.border",
        "panel.border",
        "editorWidget.border",
      ) ??
      f.border ??
      "#232421",
    accentDim: getColor(c, "editor.foreground") ?? f.accentDim ?? "#95978d",
    tabBar:
      firstColor(
        c,
        "tab.inactiveBackground",
        "editorGroupHeader.tabsBackground",
        "sideBar.background",
        "editor.background",
      ) ??
      f.tabBar ??
      "#0b0b0a",
    tabActive: getColor(c, "tab.activeBackground") ?? f.tabActive ?? "#121311",
    statusBarBg: getColor(c, "statusBar.background") ?? f.statusBarBg ?? "#1a1b18",
    statusBarText: getColor(c, "statusBar.foreground") ?? f.statusBarText ?? "#d4ff3a",
    highlightMark:
      getColor(c, "editor.wordHighlightBackground") ??
      getColor(c, "editor.rangeHighlightBackground") ??
      getColor(c, "editor.selectionHighlightBackground") ??
      f.highlightMark ??
      "#64748b",
    highlightAdd:
      getColor(c, "diffEditor.insertedTextBackground") ??
      getColor(c, "diffEditor.insertedLineBackground") ??
      f.highlightAdd ??
      "#86efac",
    highlightRemove:
      getColor(c, "diffEditor.removedTextBackground") ??
      getColor(c, "diffEditor.removedLineBackground") ??
      f.highlightRemove ??
      "#fca5a5",
  };

  // Solid parts of the frame draw see-through theme colors over the page.
  for (const key of ["surface", "border", "tabBar", "tabActive", "statusBarBg"] as const) {
    colors[key] = flatten(colors[key], colors.page);
  }
  colors.border = visibleBorder(colors);
  return colors;
}

// The color a see-through color shows over a solid background.
function flatten(color: string, background: string): string {
  const parsed = tinycolor(color);
  const alpha = parsed.getAlpha();
  if (alpha >= 1) return color;
  return tinycolor.mix(background, parsed.setAlpha(1), alpha * 100).toHexString();
}

// The frame's border should set it apart from the backdrop and from its
// own code area, as Lime's does (about 1.3:1). Many themes draw borders so
// close to the background they vanish, so those step toward the text color
// until they show.
const BORDER_CONTRAST = 1.25;

function visibleBorder({ border, page, tabActive, accentDim }: FrameColors): string {
  const contrast = (color: string) =>
    Math.min(tinycolor.readability(color, page), tinycolor.readability(color, tabActive));
  if (contrast(border) >= BORDER_CONTRAST) return border;
  for (let amount = 2; amount <= 60; amount += 2) {
    const candidate = tinycolor.mix(page, accentDim, amount).toHexString();
    if (contrast(candidate) >= BORDER_CONTRAST + 0.05) return candidate;
  }
  return border;
}

// A theme color, with short hex (#fff, #fff8) spelled out. Fully
// transparent colors count as unset, as themes use them to hide a part.
function getColor(colors: Record<string, string | null>, key: string): string | undefined {
  const value = colors[key];
  if (value == null || !/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) return undefined;
  const hex = value.length <= 5 ? value.replace(/[0-9a-f]/gi, (digit) => digit + digit) : value;
  if (hex.length === 9 && hex.slice(7) === "00") return undefined;
  return hex;
}

function firstColor(colors: Record<string, string | null>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = getColor(colors, key);
    if (value) return value;
  }
  return undefined;
}
