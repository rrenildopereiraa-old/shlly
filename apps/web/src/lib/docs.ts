import { readFileSync } from "node:fs";
import path from "node:path";
import type { DocPage } from "./doc-pages.ts";

export { DOC_PAGES, docHref, docMarkdownHref, findDoc } from "./doc-pages.ts";
export type { DocPage } from "./doc-pages.ts";

const CONTENT_DIR = path.join(process.cwd(), "content/docs");

/** A page's Markdown, as written in content/docs. Server only. */
export function readDoc(page: DocPage): string {
  return readFileSync(path.join(CONTENT_DIR, `${page.slug || "index"}.md`), "utf8");
}
