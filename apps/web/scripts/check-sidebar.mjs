// Fails the build when a docs page is missing from the sidebar, listed twice, or listed without a page.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = readdirSync(join(root, "src/content/docs"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

const source = readFileSync(join(root, "src/config/sidebar.ts"), "utf8");
const config = source.slice(source.indexOf("export const sidebarConfig"));
const slugs = [...config.replace(/title:\s*"[^"]*"/g, "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const problems = [];
for (const page of pages) {
  if (!slugs.includes(page)) problems.push(`"${page}" has a page but is not in the sidebar.`);
}
const seen = new Set();
for (const slug of slugs) {
  if (!pages.includes(slug)) problems.push(`The sidebar lists "${slug}", which has no page.`);
  if (seen.has(slug)) problems.push(`"${slug}" is in the sidebar more than once.`);
  seen.add(slug);
}

if (problems.length > 0) {
  console.error(`Sidebar check failed:\n\n${problems.map((p) => `  ${p}`).join("\n")}\n`);
  console.error(
    "Every page in src/content/docs must appear in src/config/sidebar.ts exactly once.",
  );
  process.exit(1);
}
console.log(`Sidebar check passed: ${slugs.length} pages listed exactly once.`);
