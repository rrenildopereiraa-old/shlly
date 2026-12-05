import { IconArrowLeft, IconArrowRight, IconMarkdown } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { docHref, docNeighbors, docs, findDoc } from "@/lib/docs.ts";
import { DISPLAY_STYLE } from "@/lib/fonts.ts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = findDoc((await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: docHref(doc.slug) },
  };
}

export default async function DocPage({ params }: Props) {
  const doc = findDoc((await params).slug);
  if (!doc) notFound();
  const Content = doc.mdx;
  const { previous, next } = docNeighbors(doc.slug);

  return (
    <article className="max-w:180 mx:auto">
      <header className="mb:10 pb:8 bbw:1 bs:s bc:line">
        <h1 className="m:0 c:label fs:5xl fw:500 lh:1" style={DISPLAY_STYLE}>
          {doc.title}
        </h1>
        <p className="mt:4 mb:0 c:hint fs:lg">{doc.description}</p>
        <a
          href={`${docHref(doc.slug)}.md`}
          className="d:if ai:c g:2 mt:5 px:3 py:1 br:9999 bw:1 bs:s bc:line c:hint fs:xs td:none h:c:label h:bc:hint fv:oc:focus fv:os:s fv:ow:2"
        >
          <IconMarkdown size={16} aria-hidden="true" />
          View as Markdown
        </a>
      </header>

      <Content />

      <nav aria-label="Pages" className="d:g gtc:2 g:4 mt:16 pt:8 btw:1 bs:s bc:line">
        {previous ? (
          <Link
            href={previous.href}
            className="d:f fd:c g:1 p:4 br:xl bw:1 bs:s bc:line td:none h:bc:hint fv:oc:focus fv:os:s fv:ow:2"
          >
            <span className="d:f ai:c g:1 c:hint fs:xs">
              <IconArrowLeft size={14} aria-hidden="true" /> Previous
            </span>
            <span className="c:label fw:500">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={next.href}
            className="d:f fd:c ai:fe g:1 p:4 br:xl bw:1 bs:s bc:line td:none ta:r h:bc:hint fv:oc:focus fv:os:s fv:ow:2"
          >
            <span className="d:f ai:c g:1 c:hint fs:xs">
              Next <IconArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="c:label fw:500">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
