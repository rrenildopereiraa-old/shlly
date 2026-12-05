import { DOC_PAGES, docMarkdownHref } from "@/lib/docs.ts";
import { site } from "@/lib/site.ts";

export const dynamic = "force-static";

/** The docs for AI tools, as https://llmstxt.org describes. */
export function GET() {
  const pages = DOC_PAGES.map(
    (page) => `- [${page.title}](${site.url}${docMarkdownHref(page)}): ${page.summary}`,
  );
  const text = [
    `# ${site.name}`,
    "",
    "> Gorgeous code images from the terminal, for people and AI agents. Run `npx tdsh <file>` to turn a file into a PNG or SVG.",
    "",
    "## Docs",
    "",
    ...pages,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
