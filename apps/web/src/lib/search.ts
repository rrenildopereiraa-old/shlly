/** One section of a docs page: the part under a heading, or the page's intro. */
export interface SearchEntry {
  /** The page's title. */
  page: string;
  /** The section's heading, or undefined for the text before the first one. */
  heading?: string;
  href: string;
  text: string;
}

export interface SearchResult extends SearchEntry {
  /** A piece of the text around the first match, or its start. */
  snippet: string;
}

/** "Light and dark" → "light-and-dark", the anchor a heading gets. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Markdown as the words a reader sees: no fences, tables, links or marks. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/^```.*$/gm, "")
    .replace(/^:::.*$/gm, "")
    .replace(/^\|?[\s:|-]+\|?$/gm, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/[`*_]/g, "")
    .replace(/[|>#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** A page split at its `##` and `###` headings, each part one entry. */
export function splitPage(page: string, href: string, markdown: string): SearchEntry[] {
  const entries: SearchEntry[] = [];
  let heading: string | undefined;
  let lines: string[] = [];
  let inFence = false;
  const flush = () => {
    const text = plainText(lines.join("\n"));
    if (text || heading) {
      entries.push({ page, heading, href: heading ? `${href}#${slugify(heading)}` : href, text });
    }
  };
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    const match = !inFence && /^#{2,3}\s+(.*)$/.exec(line);
    if (match) {
      flush();
      heading = plainText(match[1]!);
      lines = [];
    } else {
      lines.push(line);
    }
  }
  flush();
  return entries;
}

const SNIPPET_BEFORE = 40;
const SNIPPET_LENGTH = 140;

function snippet(text: string, words: string[]): string {
  const lower = text.toLowerCase();
  const at = Math.min(...words.map((word) => lower.indexOf(word)).filter((index) => index >= 0));
  const start = Number.isFinite(at) ? Math.max(0, at - SNIPPET_BEFORE) : 0;
  const piece = text.slice(start, start + SNIPPET_LENGTH).trim();
  return `${start > 0 ? "…" : ""}${piece}${start + SNIPPET_LENGTH < text.length ? "…" : ""}`;
}

/**
 * The entries holding every word of the query, best first: a match in a
 * heading counts most, then in the page's title, then in the text.
 */
export function search(entries: SearchEntry[], query: string, limit = 8): SearchResult[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const phrase = words.join(" ");
  const scored: { entry: SearchEntry; score: number; order: number }[] = [];
  entries.forEach((entry, order) => {
    const heading = (entry.heading ?? "").toLowerCase();
    const page = entry.page.toLowerCase();
    const text = entry.text.toLowerCase();
    if (
      !words.every((word) => heading.includes(word) || page.includes(word) || text.includes(word))
    ) {
      return;
    }
    let score = 0;
    if (heading.includes(phrase)) score += 10;
    if (page.includes(phrase)) score += entry.heading ? 4 : 8;
    for (const word of words) {
      if (heading.includes(word)) score += 3;
      if (page.includes(word)) score += 2;
      if (text.includes(word)) score += 1;
    }
    scored.push({ entry, score, order });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ entry }) => ({ ...entry, snippet: snippet(entry.text, words) }));
}
