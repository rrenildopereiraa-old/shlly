export interface DocPage {
  /** The page's address under /docs; "" is /docs itself. */
  slug: string;
  /** Its name in the navigation. */
  title: string;
  /** One line, for llms.txt and the page's description. */
  summary: string;
}

/** Every docs page, in the order the navigation lists them. */
export const DOC_PAGES: DocPage[] = [
  { slug: "", title: "Getting started", summary: "Install tdsh and make your first images." },
  { slug: "render", title: "Render", summary: "Every flag, output format and exit code." },
  { slug: "themes", title: "Themes", summary: "The themes, and light and dark mode." },
  { slug: "ratios", title: "Ratios", summary: "Shapes, and fixed sizes for social posts." },
  {
    slug: "agents",
    title: "For AI agents",
    summary: "Let Claude or another agent make code images for you.",
  },
];

export function findDoc(slug: string): DocPage | undefined {
  return DOC_PAGES.find((page) => page.slug === slug);
}

/** The page's address on the site. */
export function docHref(page: DocPage): string {
  return page.slug ? `/docs/${page.slug}` : "/docs";
}

/** The same page as plain Markdown, for agents. */
export function docMarkdownHref(page: DocPage): string {
  return `${docHref(page)}.md`;
}
