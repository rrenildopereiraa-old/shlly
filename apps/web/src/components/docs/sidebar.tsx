"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocSection } from "@/lib/docs.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";

/** The docs' sections and pages, each list on a thin rail with the open page marked on it. */
export function DocsNav({
  sections,
  onNavigate,
}: {
  sections: DocSection[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className="d:f fd:c g:7">
      {sections.map((section) => (
        <div key={section.title} className="d:f fd:c g:3">
          <h2 className="m:0 c:hint fs:xs fw:400 tt:u ls:2" style={MONO_STYLE}>
            {section.title}
          </h2>
          <ul className="d:f fd:c m:0 p:0 lst:none blw:1 bs:s bc:line">
            {section.links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`d:b ml:-px py:1 pl:4 blw:2 bs:s fs:sm td:none fv:oc:focus fv:os:s fv:ow:2 ${
                      active
                        ? "bc:label c:label fw:600"
                        : "bc:transparent c:hint h:c:label h:bc:hint"
                    }`}
                  >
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
