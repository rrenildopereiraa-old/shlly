import { docSections, findDoc } from "@/lib/docs.ts";
import { site } from "@/lib/site.ts";

export const dynamic = "force-static";

/** The docs for AI tools, as https://llmstxt.org describes. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> Gorgeous code images from the terminal, for people and AI agents. Run `npx tdsh <file>` to turn a file into a PNG or SVG.",
    "",
    "Every page below is plain Markdown.",
    "",
  ];
  for (const section of docSections()) {
    lines.push(`## ${section.title}`, "");
    for (const link of section.links) {
      const doc = findDoc(link.href.replace("/docs/", ""));
      lines.push(`- [${link.title}](${site.url}${link.href}.md): ${doc?.description ?? ""}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
