import Link from "next/link";
import type { ReactNode } from "react";
import { DocsNav } from "@/components/docs-nav.tsx";
import { Logo } from "@/components/logo.tsx";
import { site } from "@/lib/site.ts";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h:dvh bg:page">
      <header className="d:f ai:c g:4 p:st t:0 zi:10 px:4 py:3 bbw:1 bs:s bc:line bg:page">
        <Link href="/docs" aria-label="tdsh docs" className="d:f ai:c td:none">
          <Logo />
        </Link>
        <span className="c:hint fs:sm">Docs</span>
        <div className="f:1" />
        <Link href="/" className="c:hint fs:sm td:none h:c:label">
          Editor
        </Link>
        <a href={site.repo} className="c:hint fs:sm td:none h:c:label">
          GitHub
        </a>
      </header>
      <div className="d:f fd:c @md:fd:r mx:auto max-w:256 px:4">
        <aside className="fs:0 @md:w:56 py:4 @md:py:8 @md:pr:8">
          <DocsNav />
        </aside>
        <main className="f:1 min-w:0 py:6 @md:py:10 max-w:192">{children}</main>
      </div>
    </div>
  );
}
