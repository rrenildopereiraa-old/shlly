#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import packageJson from "../package.json" with { type: "json" };
import {
  DEFAULT_MODE,
  DEFAULT_PADDING,
  DEFAULT_THEME,
  parse,
  type RenderArgs,
  UsageError,
} from "./args.ts";
import { DOC_PAGES, readDoc } from "./pages.ts";
import { RATIOS } from "./ratios.ts";
import { type ImageFormat, languageForFile, render } from "./render.ts";
import { previewColors, resolveTheme, THEME_FAMILIES, type Mode } from "./themes.ts";

const out = process.stdout;
const err = process.stderr;

// A reader that stops early, like `shully themes | head`, closes the pipe:
// that ends shully quietly instead of crashing it.
out.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EPIPE") process.exit(0);
  throw error;
});

/** Colors and symbols only for a person at a terminal, never for pipes or agents. */
const pretty = out.isTTY === true && !process.env.NO_COLOR && process.env.TERM !== "dumb";

const paint = (code: string) => (text: string) => (pretty ? `\x1b[${code}m${text}\x1b[0m` : text);
const bold = paint("1");
const dim = paint("2");
const green = paint("32");
const red = paint("31");

/** A truecolor block, for theme swatches. */
function swatch(color: string, text = "  ") {
  const [r, g, b] = [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16));
  return `\x1b[48;2;${r};${g};${b}m${text}\x1b[0m`;
}

function fg(color: string, text: string) {
  const [r, g, b] = [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16));
  return `\x1b[38;2;${r};${g};${b}m${text}`;
}

function json(value: unknown) {
  out.write(`${JSON.stringify(value, null, 2)}\n`);
}

function help() {
  const flag = (name: string, text: string) => `  ${bold(name.padEnd(24))}${text}`;
  out.write(
    [
      `${bold("shully")} ${dim(`v${packageJson.version}`)}: code images from the terminal`,
      "",
      bold("Usage"),
      `  shully <file> [flags]        Render a file to an image`,
      `  shully themes                List themes`,
      `  shully ratios                List ratios and sizes`,
      `  shully docs [page]           List the docs, or print a page as Markdown`,
      "",
      bold("Input"),
      flag("<file>", "A file, or - to read from stdin"),
      flag("-L, --lines <range>", "Only these lines: 12, 12-40 or 12-"),
      flag("-l, --lang <id>", "Language; detected from the file name"),
      "",
      bold("Output"),
      flag("-o, --output <path>", "Where to write; .png or .svg (default: <file>.png)"),
      flag("    --json", "Print the result as JSON"),
      "",
      bold("Look"),
      flag("-t, --theme <id>", `Theme (default: ${DEFAULT_THEME})`),
      flag("-m, --mode <mode>", `light or dark, for themes with both (default: ${DEFAULT_MODE})`),
      flag("-p, --padding <px>", `Space around the window (default: ${DEFAULT_PADDING})`),
      flag("-r, --ratio <id>", "auto, 1:1, 16:9, x-post… (default: auto)"),
      "",
      flag("-h, --help", "Show this help"),
      flag("-v, --version", "Show the version"),
      "",
      bold("Examples"),
      `  shully app.ts`,
      `  shully app.ts -t nord -p 96 -r x-post -o shot.png`,
      `  shully server.go -L 20-48 -m light`,
      `  cat query.sql | shully - -l sql -o query.svg`,
      "",
    ].join("\n"),
  );
}

function listThemes(mode: Mode, asJson: boolean) {
  const rows = THEME_FAMILIES.map((family) => {
    const theme = resolveTheme(family.id, mode)!;
    return {
      id: family.id,
      label: family.label,
      modes: family.light ? ["light", "dark"] : ["dark"],
      background: theme.colors.page,
      preview: previewColors(theme.shikiName),
    };
  });
  if (asJson) return json(rows);
  if (!pretty) {
    for (const row of rows) out.write(`${row.id}\t${row.label}\t${row.modes.join(",")}\n`);
    return;
  }
  for (const row of rows) {
    const dots = row.preview.map((color) => fg(color, "●")).join(" ");
    const preview = swatch(row.background, ` ${dots} `);
    const modes = row.modes.length === 2 ? dim("light, dark") : dim("dark only");
    out.write(`  ${preview}  ${bold(row.id.padEnd(12))}${row.label.padEnd(12)}${modes}\n`);
  }
  out.write(
    `\n  ${dim(`Showing ${mode} mode. Pick a mode directly with ids like mono-light or github-dark.`)}\n`,
  );
}

function listRatios(asJson: boolean) {
  const rows = RATIOS.map(({ id, label, size }) => ({ id, label, size: size ?? null }));
  if (asJson) return json(rows);
  for (const row of rows) {
    out.write(
      pretty ? `  ${bold(row.id.padEnd(18))}${dim(row.label)}\n` : `${row.id}\t${row.label}\n`,
    );
  }
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8");
}

async function readInput(file: string): Promise<string> {
  if (file === "-") return readStdin();
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") throw new UsageError(`No file at ${file}.`);
    if (code === "EISDIR") throw new UsageError(`${file} is a folder; give shully a file.`);
    throw error;
  }
}

function pickLines(code: string, args: RenderArgs): string {
  if (!args.lines) return code;
  const lines = code.split("\n");
  const { start, end = lines.length } = args.lines;
  if (start > lines.length) {
    throw new UsageError(`--lines starts at ${start}, but ${args.file} has ${lines.length} lines.`);
  }
  return lines.slice(start - 1, end).join("\n");
}

function outputFormat(path: string): ImageFormat {
  const extension = extname(path).toLowerCase();
  if (extension === ".png" || extension === ".svg") return extension.slice(1) as ImageFormat;
  throw new UsageError(
    `shully writes .png and .svg images, so --output ${path} needs one of those endings.`,
  );
}

function kilobytes(bytes: number) {
  return bytes < 1024 ? `${bytes} B` : `${Math.round(bytes / 1024)} KB`;
}

/** A spinner on stderr while a person waits; nothing otherwise. */
function spinner(text: string) {
  if (!pretty || !err.isTTY) return () => {};
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let frame = 0;
  const draw = () => err.write(`\r${bold(frames[frame++ % frames.length]!)} ${dim(text)}`);
  draw();
  const timer = setInterval(draw, 80);
  return () => {
    clearInterval(timer);
    err.write("\r\x1b[2K");
  };
}

async function runRender(args: RenderArgs, asJson: boolean) {
  const fromStdin = args.file === "-";
  const output = args.output ?? `${fromStdin ? "shully" : basename(args.file)}.png`;
  const format = outputFormat(output);
  const code = pickLines(await readInput(args.file), args);
  const lang = args.lang ?? (fromStdin ? "text" : languageForFile(args.file));
  const title = fromStdin ? "Untitled" : basename(args.file);

  const stop = spinner(`Rendering ${title}`);
  let result;
  try {
    result = await render({
      code,
      lang,
      title,
      theme: args.theme,
      padding: args.padding,
      ratio: args.ratio,
      format,
    });
  } finally {
    stop();
  }
  await writeFile(output, result.data);

  if (asJson) {
    return json({
      output,
      format,
      width: result.width,
      height: result.height,
      bytes: result.data.length,
      theme: args.theme.id,
      mode: args.theme.mode,
      lang,
      ratio: args.ratio.id,
    });
  }
  if (!pretty) return out.write(`${output}\n`);
  const details = [
    `${result.width} × ${result.height}`,
    // A family with both modes says which one; a variant's label already does.
    THEME_FAMILIES.some((family) => family.id === args.theme.id && family.light)
      ? `${args.theme.label} ${args.theme.mode}`
      : args.theme.label,
    lang,
    kilobytes(result.data.length),
  ];
  out.write(`${green("✓")} ${bold(output)}  ${dim(details.join(" · "))}\n`);
}

function showDocs(page: string | undefined, asJson: boolean) {
  if (page) {
    const markdown = readDoc(page);
    return asJson ? json({ page, markdown }) : out.write(markdown);
  }
  if (asJson) return json(DOC_PAGES.map(({ id, title }) => ({ id, title })));
  for (const { id, title } of DOC_PAGES) {
    out.write(pretty ? `  ${bold(id.padEnd(10))}${dim(title)}\n` : `${id}\t${title}\n`);
  }
  if (pretty) out.write(`\n  ${dim("Print one with shully docs <page>.")}\n`);
}

async function main() {
  const args = parse(process.argv.slice(2));
  switch (args.kind) {
    case "help":
      return help();
    case "version":
      return args.json
        ? json({ version: packageJson.version })
        : out.write(`${packageJson.version}\n`);
    case "themes":
      return listThemes(args.mode, args.json);
    case "ratios":
      return listRatios(args.json);
    case "docs":
      return showDocs(args.page, args.json);
    case "render":
      return runRender(args.render, args.json);
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  const usage = error instanceof UsageError;
  if (process.argv.includes("--json")) {
    json({ error: message });
  } else {
    err.write(`${pretty ? red("✗") : "error:"} ${message}\n`);
    if (!usage && error instanceof Error && error.stack) err.write(`${dim(error.stack)}\n`);
  }
  process.exitCode = usage ? 2 : 1;
});
