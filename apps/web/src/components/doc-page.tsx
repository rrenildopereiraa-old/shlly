import { Markdown } from "@/components/markdown.tsx";
import { type DocPage as Page, docMarkdownHref, readDoc } from "@/lib/docs.ts";

/** One docs page, with a link to the same page as Markdown. */
export function DocPage({ page }: { page: Page }) {
  return (
    <article>
      <Markdown source={readDoc(page)} />
      <p className="mt:12 pt:4 btw:1 bs:s bc:line fs:sm c:hint">
        <a href={docMarkdownHref(page)} className="c:hint h:c:label">
          View as Markdown
        </a>
      </p>
    </article>
  );
}
