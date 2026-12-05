import Link from "next/link";
import type { ReactNode } from "react";
import { MobileNav } from "@/components/docs/mobile-nav.tsx";
import { DocsSearch } from "@/components/docs/search.tsx";
import { DocsNav } from "@/components/docs/sidebar.tsx";
import { TableOfContents } from "@/components/docs/toc.tsx";
import { Logo } from "@/components/logo.tsx";
import { docSections, searchEntries } from "@/lib/docs.ts";
import { site } from "@/lib/site.ts";

const NAV_LINK = "c:hint fs:sm td:none h:c:label fv:oc:focus fv:os:s fv:ow:2";

export default function DocsLayout({ children }: { children: ReactNode }) {
  const sections = docSections();
  return (
    <div className="min-h:dvh bg:page c:label">
      <a
        href="#main"
        className="p:f t:-20 l:2 zi:50 px:3 py:2 br:lg bg:surface c:label fs:sm fv:t:2 fv:oc:focus fv:os:s fv:ow:2"
      >
        Skip to content
      </a>
      <header className="p:st t:0 zi:10 bbw:1 bs:s bc:line bg:page/90 bf-b:md">
        <div className="d:f ai:c g:3 mx:auto px:4 @md:px:8 h:14 max-w:360">
          <MobileNav sections={sections} />
          <Link href="/docs" aria-label={`${site.name} docs`} className="d:f ai:c td:none">
            <Logo />
          </Link>
          <div className="ml:auto">
            <DocsSearch entries={searchEntries()} />
          </div>
          <nav aria-label="Site" className="d:f ai:c g:4 @md:g:6">
            <Link href="/docs" className="c:label fs:sm fw:600 td:none">
              Docs
            </Link>
            <Link href="/" className={NAV_LINK}>
              Editor
            </Link>
            <a href={site.repo} className={NAV_LINK}>
              GitHub
            </a>
          </nav>
        </div>
      </header>
      <div className="d:f mx:auto max-w:360">
        <aside className="d:none @lg:d:b w:64 fs:0">
          <div className="p:st t:14 px:8 py:8 max-h:calc(100dvh-3.5rem) oy:auto">
            <DocsNav sections={sections} />
          </div>
        </aside>
        <main
          id="main"
          className="f:1 min-w:0 min-h:calc(100dvh-3.5rem) @lg:blw:1 @xl:brw:1 bs:d bc:dash"
        >
          {children}
        </main>
        <aside className="d:none @xl:d:b w:52 fs:0">
          <div className="p:st t:14 px:6 py:10">
            <TableOfContents />
          </div>
        </aside>
      </div>
    </div>
  );
}
