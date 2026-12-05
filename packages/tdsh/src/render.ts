import { readFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import {
  type BundledLanguage,
  bundledLanguagesInfo,
  createHighlighter,
  type ThemedToken,
} from "shiki";
import type { Ratio } from "./ratios.ts";
import { loadShikiTheme, type ResolvedTheme } from "./themes.ts";

export type ImageFormat = "png" | "svg";

export interface RenderOptions {
  code: string;
  /** A Shiki language id or alias; `text` for none. */
  lang: string;
  /** The name in the tab. */
  title: string;
  theme: ResolvedTheme;
  /** Space around the code window, in px. */
  padding: number;
  ratio: Ratio;
  format: ImageFormat;
  /** Image pixels per layout pixel, for PNG. A ratio with a fixed size ignores it. */
  scale?: number;
}

export interface RenderResult {
  data: Buffer;
  width: number;
  height: number;
}

// Sizes match the website's frame: 14px code at 1.5 line height, 16px around
// the code, a 14px tab name with 16px either side.
const FONT_SIZE = 14;
const LINE_HEIGHT = Math.round(FONT_SIZE * 1.5);
// Every JetBrains Mono glyph is 600 units wide on a 1000-unit em.
const CHAR_WIDTH = FONT_SIZE * 0.6;
const CODE_PADDING = 16;
const TAB_PADDING_X = 16;
const TAB_HEIGHT = 42;
const BORDER = 1;
const MIN_WINDOW_WIDTH = 400;
// A fixed-size ratio never shrinks the code below half its layout size,
// as the default 2x export does.
const MIN_PRESET_FIT = 0.5;
const DEFAULT_SCALE = 2;

const TEXT_LANGS = new Set(["text", "txt", "plain", "plaintext"]);

/** Every id and alias `--lang` accepts, plus `text`. */
export const LANGUAGE_IDS: string[] = [
  "text",
  ...bundledLanguagesInfo.flatMap((info) => [info.id, ...(info.aliases ?? [])]),
];

/** The language for a file name, from its extension; `text` when unknown. */
export function languageForFile(fileName: string): string {
  const extension = fileName.split(".").pop()?.toLowerCase();
  if (!extension || extension === fileName.toLowerCase()) return "text";
  const match = bundledLanguagesInfo.find(
    (info) => info.id === extension || info.aliases?.includes(extension),
  );
  return match?.id ?? "text";
}

export function isLanguage(lang: string): boolean {
  return LANGUAGE_IDS.includes(lang.toLowerCase());
}

type Node = { type: string; props: Record<string, unknown> };

function el(type: string, style: Record<string, unknown>, children?: unknown): Node {
  return { type, props: { style, children } };
}

async function fontData(file: string) {
  return readFile(new URL(import.meta.resolve(`@fontsource/jetbrains-mono/files/${file}`)));
}

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;

function loadFonts() {
  fonts ??= Promise.all(
    (
      [
        [400, "normal"],
        [400, "italic"],
        [700, "normal"],
        [700, "italic"],
      ] as const
    ).map(async ([weight, style]) => ({
      name: "JetBrains Mono",
      data: await fontData(`jetbrains-mono-latin-${weight}-${style}.woff`),
      weight,
      style,
    })),
  );
  return fonts;
}

async function tokenize(code: string, lang: string, theme: ResolvedTheme) {
  const shikiTheme = await loadShikiTheme(theme.shikiName);
  // `--lang` was checked against Shiki's languages before rendering.
  const language = TEXT_LANGS.has(lang) ? "text" : (lang as BundledLanguage);
  const highlighter = await createHighlighter({
    themes: [shikiTheme],
    langs: language === "text" ? [] : [language],
  });
  try {
    return highlighter.codeToTokens(code, {
      lang: language,
      theme: theme.shikiName,
    });
  } finally {
    highlighter.dispose();
  }
}

// Shiki's font style bits.
const ITALIC = 1;
const BOLD = 2;
const UNDERLINE = 4;

function tokenNode(token: ThemedToken, fallback: string): Node {
  const style = token.fontStyle ?? 0;
  return el(
    "span",
    {
      color: token.color ?? fallback,
      fontStyle: style & ITALIC ? "italic" : "normal",
      fontWeight: style & BOLD ? 700 : 400,
      textDecoration: style & UNDERLINE ? "underline" : "none",
      whiteSpace: "pre",
    },
    token.content,
  );
}

/** Renders code into a framed image. */
export async function render(options: RenderOptions): Promise<RenderResult> {
  const { theme, padding, ratio } = options;
  const colors = theme.colors;
  // Tabs render as two spaces, as most editors show them.
  const code = options.code.replace(/\t/g, "  ").replace(/\n+$/, "");
  const { tokens, fg } = await tokenize(code, options.lang.toLowerCase(), theme);
  const foreground = fg ?? colors.accentDim;

  const columns = Math.max(1, ...code.split("\n").map((line) => line.length));
  const title = options.title || "Untitled";
  const tabWidth = Math.ceil(title.length * CHAR_WIDTH) + TAB_PADDING_X * 2;
  const windowWidth = Math.max(
    MIN_WINDOW_WIDTH,
    Math.ceil(columns * CHAR_WIDTH) + CODE_PADDING * 2 + BORDER * 2,
    tabWidth + BORDER * 2,
  );
  const windowHeight = BORDER * 2 + TAB_HEIGHT + CODE_PADDING * 2 + tokens.length * LINE_HEIGHT;

  // The canvas: the window plus padding, widened or heightened to the ratio.
  let width = windowWidth + padding * 2;
  let height = windowHeight + padding * 2;
  if (ratio.value !== undefined) {
    if (width / height < ratio.value) width = height * ratio.value;
    else height = width / ratio.value;
  }
  if (ratio.size) {
    // Exactly the preset's shape, so the image comes out at its exact size.
    const fit = Math.max(width / ratio.size.width, height / ratio.size.height, MIN_PRESET_FIT);
    width = ratio.size.width * fit;
    height = ratio.size.height * fit;
  } else {
    width = Math.ceil(width);
    height = Math.ceil(height);
  }

  const tab = el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      height: TAB_HEIGHT,
      paddingLeft: TAB_PADDING_X,
      paddingRight: TAB_PADDING_X,
      backgroundColor: colors.tabActive,
      borderRight: `${BORDER}px solid ${colors.border}`,
      color: colors.accentDim,
      fontSize: FONT_SIZE,
      whiteSpace: "pre",
    },
    title,
  );
  const tabBar = el("div", { display: "flex", backgroundColor: colors.tabBar }, [
    tab,
    el("div", { flexGrow: 1, borderBottom: `${BORDER}px solid ${colors.border}` }),
  ]);
  const lines = tokens.map((line) =>
    el(
      "div",
      { display: "flex", height: LINE_HEIGHT, alignItems: "center" },
      line.map((token) => tokenNode(token, foreground)),
    ),
  );
  const codeArea = el(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      flexGrow: 1,
      padding: CODE_PADDING,
      backgroundColor: colors.tabActive,
      fontSize: FONT_SIZE,
    },
    lines,
  );
  const codeWindow = el(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      width: windowWidth,
      height: windowHeight,
      backgroundColor: colors.surface,
      border: `${BORDER}px solid ${colors.border}`,
      overflow: "hidden",
    },
    [tabBar, codeArea],
  );
  const canvas = el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      backgroundColor: colors.page,
      fontFamily: "JetBrains Mono",
    },
    codeWindow,
  );

  const svg = await satori(canvas as Parameters<typeof satori>[0], {
    width,
    height,
    fonts: await loadFonts(),
  });

  if (options.format === "svg") {
    return { data: Buffer.from(svg), width: Math.round(width), height: Math.round(height) };
  }

  const scale = options.scale ?? DEFAULT_SCALE;
  const targetWidth = ratio.size ? ratio.size.width : Math.round(width * scale);
  const png = new Resvg(svg, { fitTo: { mode: "width", value: targetWidth } }).render();
  return { data: png.asPng(), width: png.width, height: png.height };
}
