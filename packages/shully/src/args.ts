import { parseArgs } from "node:util";
import { DOC_IDS } from "./pages.ts";
import { findRatio, RATIO_IDS, type Ratio } from "./ratios.ts";
import { isLanguage, LANGUAGE_IDS } from "./render.ts";
import { didYouMean } from "./suggest.ts";
import { type Mode, resolveTheme, type ResolvedTheme, themeIds } from "./themes.ts";

/** A mistake in how shully was called. Its message is shown as is. */
export class UsageError extends Error {}

export const COMMANDS = ["render", "themes", "ratios", "docs"] as const;
export type Command = (typeof COMMANDS)[number];

export const DEFAULT_THEME = "mono";
export const DEFAULT_MODE: Mode = "dark";
export const DEFAULT_PADDING = 64;
const MAX_PADDING = 512;

export const OPTIONS = {
  lines: { type: "string", short: "L" },
  lang: { type: "string", short: "l" },
  output: { type: "string", short: "o" },
  json: { type: "boolean" },
  theme: { type: "string", short: "t" },
  mode: { type: "string", short: "m" },
  padding: { type: "string", short: "p" },
  ratio: { type: "string", short: "r" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
} as const;

const FLAG_NAMES = Object.keys(OPTIONS).map((name) => `--${name}`);

export interface LineRange {
  start: number;
  /** Inclusive; `undefined` runs to the last line. */
  end?: number;
}

export interface RenderArgs {
  /** A path, or `-` for stdin. */
  file: string;
  lines?: LineRange;
  /** `undefined` detects it from the file name. */
  lang?: string;
  /** `undefined` writes next to where shully runs, named after the file. */
  output?: string;
  theme: ResolvedTheme;
  padding: number;
  ratio: Ratio;
}

export type ParsedArgs =
  | { kind: "help"; json: boolean }
  | { kind: "version"; json: boolean }
  | { kind: "themes"; json: boolean; mode: Mode }
  | { kind: "ratios"; json: boolean }
  | { kind: "docs"; json: boolean; page?: string }
  | { kind: "render"; json: boolean; render: RenderArgs };

/** `12-40`, `12`, `12-`: 1-based, inclusive. */
export function parseLines(value: string): LineRange {
  const match = /^(\d+)(?:(-)(\d*))?$/.exec(value.trim());
  if (!match) {
    throw new UsageError(`--lines takes a line or a range, like 12 or 12-40, not "${value}".`);
  }
  const start = Number(match[1]);
  const end = match[2] ? (match[3] ? Number(match[3]) : undefined) : start;
  if (start < 1) throw new UsageError("--lines starts at line 1.");
  if (end !== undefined && end < start) {
    throw new UsageError(`--lines ${value} ends before it starts.`);
  }
  return { start, end };
}

function parseMode(value: string | undefined): Mode {
  if (value === undefined) return DEFAULT_MODE;
  const mode = value.toLowerCase();
  if (mode === "light" || mode === "dark") return mode;
  throw new UsageError(
    `--mode takes "light" or "dark", not "${value}".${didYouMean(mode, ["light", "dark"])}`,
  );
}

function parsePadding(value: string | undefined): number {
  if (value === undefined) return DEFAULT_PADDING;
  const padding = Number(value);
  if (!/^\d+$/.test(value) || padding > MAX_PADDING) {
    throw new UsageError(`--padding takes a number of pixels from 0 to ${MAX_PADDING}, like 64.`);
  }
  return padding;
}

/** The long name of `-p` or `--padding`, as parseArgs quotes either. */
function longName(quoted: string): string {
  const long = /--([a-z-]+)/.exec(quoted)?.[1];
  if (long) return long;
  const short = /-(\w)/.exec(quoted)?.[1];
  const match = Object.entries(OPTIONS).find(
    ([, option]) => "short" in option && option.short === short,
  );
  return match?.[0] ?? quoted.replace(/^-+/, "");
}

/** parseArgs' error as one shully explains, with a suggestion where one fits. */
function unknownOption(error: NodeJS.ErrnoException): UsageError {
  const flag = /'(-{1,2}[^']+)'/.exec(error.message)?.[1];
  if (!flag) return new UsageError(error.message);
  // A flag followed by nothing, or by something that looks like a flag.
  if (error.code === "ERR_PARSE_ARGS_INVALID_OPTION_VALUE") {
    return new UsageError(`--${longName(flag)} needs a value after it.`);
  }
  return new UsageError(
    `Unknown flag ${flag}.${didYouMean(flag, FLAG_NAMES)} Run shully --help to see every flag.`,
  );
}

/** Reads shully's arguments, without the node and script paths. */
export function parse(argv: string[]): ParsedArgs {
  let parsed;
  try {
    parsed = parseArgs({ args: argv, options: OPTIONS, allowPositionals: true, strict: true });
  } catch (error) {
    throw unknownOption(error as NodeJS.ErrnoException);
  }
  const { values, positionals } = parsed;
  const json = values.json ?? false;

  if (values.help) return { kind: "help", json };
  if (values.version) return { kind: "version", json };

  let [first, ...rest] = positionals;
  let command: Command = "render";
  if (first && (COMMANDS as readonly string[]).includes(first)) {
    command = first as Command;
    [first, ...rest] = rest;
  }

  if (command === "themes") return { kind: "themes", json, mode: parseMode(values.mode) };
  if (command === "ratios") return { kind: "ratios", json };
  if (command === "docs") {
    if (!first) return { kind: "docs", json };
    const page = first.toLowerCase().replace(/\.md$/, "");
    if (!DOC_IDS.includes(page)) {
      throw new UsageError(
        `No docs page "${first}".${didYouMean(page, DOC_IDS)} Run shully docs to see them all.`,
      );
    }
    return { kind: "docs", json, page };
  }

  if (!first) {
    if (positionals.length === 0 && argv.length === 0) return { kind: "help", json };
    throw new UsageError("Give a file to render, like shully app.ts, or - to read from stdin.");
  }
  if (rest.length > 0) {
    throw new UsageError(
      `shully renders one file at a time, but got ${positionals.length}: ${positionals.join(", ")}.`,
    );
  }

  const mode = parseMode(values.mode);
  const themeId = values.theme ?? DEFAULT_THEME;
  const theme = resolveTheme(themeId, mode);
  if (!theme) {
    throw new UsageError(
      `Unknown theme "${themeId}".${didYouMean(themeId, themeIds())} Run shully themes to see them all.`,
    );
  }

  const ratioId = values.ratio ?? "auto";
  const ratio = findRatio(ratioId);
  if (!ratio) {
    throw new UsageError(
      `Unknown ratio "${ratioId}".${didYouMean(ratioId, RATIO_IDS)} Run shully ratios to see them all.`,
    );
  }

  if (values.lang !== undefined && !isLanguage(values.lang)) {
    throw new UsageError(
      `Unknown language "${values.lang}".${didYouMean(values.lang, LANGUAGE_IDS)}`,
    );
  }

  return {
    kind: "render",
    json,
    render: {
      file: first,
      lines: values.lines === undefined ? undefined : parseLines(values.lines),
      lang: values.lang?.toLowerCase(),
      output: values.output,
      theme,
      padding: parsePadding(values.padding),
      ratio,
    },
  };
}
