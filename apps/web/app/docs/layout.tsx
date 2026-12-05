import Link from "next/link";
import type { ReactNode } from "react";
import { MobileNav } from "@/components/docs/mobile-nav.tsx";
import { DocsNav } from "@/components/docs/sidebar.tsx";
import { TableOfContents } from "@/components/docs/toc.tsx";
import { Logo } from "@/components/logo.tsx";
import { docSections } from "@/lib/docs.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { site } from "@/lib/site.ts";

export default function DocsLayout({ children }: { children: ReactNode }) {
  const sections = docSections();
  return (
    <div className="min-h:dvh bg:page c:label">
      <a
        href="#main"
        className="p:f t:-20 l:2 zi:50 px:3 py:2 br:lg bg:surface c:accent fs:sm fv:t:2 fv:oc:focus fv:os:s fv:ow:2"
      >
        Skip to content
      </a>
      <header className="p:st t:0 zi:10 bbw:1 bs:s bc:line bg:page/80 bf-b:md">
        <div className="d:f ai:c g:3 mx:auto px:4 @md:px:6 h:14 max-w:320">
          <MobileNav sections={sections} />
          <Link href="/docs" aria-label={`${site.name} docs`} className="d:f ai:c td:none">
            <Logo />
          </Link>
          <span className="px:2 py:px br:9999 bg:chip c:hint fs:xs" style={MONO_STYLE}>
            docs
          </span>
          <div className="f:1" />
          <Link href="/" className="px:2 py:1 br:md c:hint fs:sm td:none h:c:label">
            Editor
          </Link>
          <a href={site.repo} className="px:2 py:1 br:md c:hint fs:sm td:none h:c:label">
            GitHub
          </a>
        </div>
      </header>
      <div className="d:g mx:auto px:4 @md:px:6 max-w:320 @lg:gtc:12 @lg:g:8">
        <aside className="d:none @lg:d:b @lg:gc-s:3 @xl:gc-s:2">
          <div className="p:st t:14 py:10 max-h:calc(100dvh-3.5rem) oy:auto">
            <DocsNav sections={sections} />
          </div>
        </aside>
        <main id="main" className="min-w:0 py:10 @lg:gc-s:9 @xl:gc-s:8">
          {children}
        </main>
        <aside className="d:none @xl:d:b @xl:gc-s:2">
          <div className="p:st t:14 py:10">
            <TableOfContents />
          </div>
        </aside>
      </div>
    </div>
  );
}
