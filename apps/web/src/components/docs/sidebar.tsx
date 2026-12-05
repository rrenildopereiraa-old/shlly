"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocSection } from "@/lib/docs.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";

/** The docs' sections and pages, with the open one marked. */
export function DocsNav({
  sections,
  onNavigate,
}: {
  sections: DocSection[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className="d:f fd:c g:8">
      {sections.map((section) => (
        <div key={section.title} className="d:f fd:c g:2">
          <h2 className="m:0 px:3 c:hint fs:xs fw:400" style={MONO_STYLE}>
            {section.title}
          </h2>
          <ul className="d:f fd:c g:1 m:0 p:0 lst:none">
            {section.links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`d:f ai:c g:2 px:3 py:2 br:lg fs:sm td:none fv:oc:focus fv:os:s fv:ow:2 ${
                      active ? "bg:chip c:label fw:500" : "c:hint h:c:label h:bg:chip/50"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`d:b w:1 h:4 br:9999 ${active ? "bg:brand" : "bg:transparent"}`}
                    />
                    {link.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
