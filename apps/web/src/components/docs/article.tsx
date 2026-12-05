import { IconArrowLeft, IconArrowRight, IconMarkdown } from "@tabler/icons-react";
import Link from "next/link";
import { type Doc, docHref, docNeighbors } from "@/lib/docs.ts";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { sidebarConfig } from "@/config/sidebar.ts";

const PAGER =
  "d:f fd:c g:1 p:4 br:lg bw:1 bs:s bc:line td:none h:bc:hint h:bg:chip/50 fv:oc:focus fv:os:s fv:ow:2";

/** A docs page: its title block, body, and links to the pages around it, framed by dashed rules. */
export function DocArticle({ doc }: { doc: Doc }) {
  const Content = doc.mdx;
  const { previous, next } = docNeighbors(doc.slug);
  const section = sidebarConfig.docs.find((s) => s.items.includes(doc.slug))?.title;

  return (
    <article>
      <header className="d:f fd:c g:3 px:6 @md:px:12 pt:10 pb:7 bbw:1 bs:d bc:dash">
        {section && (
          <span className="c:hint fs:xs tt:u ls:2" style={MONO_STYLE}>
            {section}
          </span>
        )}
        <h1 className="m:0 c:label fs:5xl fw:600 lh:1" style={DISPLAY_STYLE}>
          {doc.title}
        </h1>
        <p className="m:0 c:hint fs:lg">{doc.description}</p>
        <a
          href={`${docHref(doc.slug)}.md`}
          className="as:fs d:if ai:c g:2 mt:2 px:3 py:1 br:9999 bw:1 bs:s bc:line c:hint fs:xs td:none h:c:label h:bc:hint fv:oc:focus fv:os:s fv:ow:2"
        >
          <IconMarkdown size={16} aria-hidden="true" />
          View as Markdown
        </a>
      </header>

      <div className="px:6 @md:px:12 pt:2 pb:6 max-w:192">
        <Content />
      </div>

      <nav aria-label="Pages" className="d:g gtc:2 g:4 px:6 @md:px:12 py:8 btw:1 bs:d bc:dash">
        {previous ? (
          <Link href={previous.href} className={PAGER}>
            <span className="d:f ai:c g:1 c:hint fs:xs" style={MONO_STYLE}>
              <IconArrowLeft size={14} aria-hidden="true" /> Previous
            </span>
            <span className="c:label fw:600">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={next.href} className={`${PAGER} ai:fe ta:r`}>
            <span className="d:f ai:c g:1 c:hint fs:xs" style={MONO_STYLE}>
              Next <IconArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="c:label fw:600">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
