import { allDocs } from "content-collections";
import { sidebarConfig } from "@/config/sidebar.ts";
import { type SearchEntry, splitPage } from "@/lib/search.ts";

export type Doc = (typeof allDocs)[number];

/** A page's title and address, small enough to hand to a client component. */
export interface DocLink {
  slug: string;
  title: string;
  href: string;
}

export interface DocSection {
  title: string;
  links: DocLink[];
}

const bySlug = new Map(allDocs.map((doc) => [doc.slug, doc]));

/** Every page, in the sidebar's reading order. */
export const docs: Doc[] = sidebarConfig.docs
  .flatMap((section) => section.items)
  .map((slug) => bySlug.get(slug))
  .filter((doc): doc is Doc => doc !== undefined);

export function findDoc(slug: string): Doc | undefined {
  return bySlug.get(slug);
}

/** The first page, index.mdx, is /docs itself. */
export function docHref(slug: string): string {
  return slug === "index" ? "/docs" : `/docs/${slug}`;
}

/** The sidebar's sections with each page's title, for the navigation. */
export function docSections(): DocSection[] {
  return sidebarConfig.docs.map((section) => ({
    title: section.title,
    links: section.items.map((slug) => ({
      slug,
      title: bySlug.get(slug)?.title ?? slug,
      href: docHref(slug),
    })),
  }));
}

/** The pages before and after this one in reading order. */
export function docNeighbors(slug: string): { previous?: DocLink; next?: DocLink } {
  const index = docs.findIndex((doc) => doc.slug === slug);
  const link = (doc?: Doc) => doc && { slug: doc.slug, title: doc.title, href: docHref(doc.slug) };
  return { previous: link(docs[index - 1]), next: link(docs[index + 1]) };
}

/** The page as plain Markdown: its title, its description and its body as written. */
export function docMarkdown(doc: Doc): string {
  return `# ${doc.title}\n\n${doc.description}\n\n${doc.content.trim()}\n`;
}

/** Every page's sections, for the search dialog. */
export function searchEntries(): SearchEntry[] {
  return docs.flatMap((doc) =>
    splitPage(doc.title, docHref(doc.slug), `${doc.description}\n\n${doc.content}`),
  );
}
