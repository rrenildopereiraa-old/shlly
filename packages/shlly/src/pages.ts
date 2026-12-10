import { readFileSync } from "node:fs";

/** The docs, in reading order: `docs/<id>.md`, shipped with the package. */
export const DOC_PAGES = [
  { id: "install", title: "Installation" },
  { id: "agents", title: "For AI agents" },
  { id: "render", title: "Render" },
  { id: "themes", title: "Themes" },
  { id: "ratios", title: "Ratios" },
] as const;

export const DOC_IDS: string[] = DOC_PAGES.map((page) => page.id);

/** Where the docs are: next to `src` in the repo, next to `dist` once published. */
export const DOCS_DIR = new URL("../docs/", import.meta.url);

export function readDoc(id: string): string {
  return readFileSync(new URL(`${id}.md`, DOCS_DIR), "utf8");
}
