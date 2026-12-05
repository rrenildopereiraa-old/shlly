"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOC_PAGES, docHref } from "@/lib/doc-pages.ts";

/** The docs' pages, with the open one marked. */
export function DocsNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs">
      <ul className="d:f @md:fd:c g:1 o:auto m:0 p:0 lst:none">
        {DOC_PAGES.map((page) => {
          const href = docHref(page);
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={`d:b px:3 py:1 br:md fs:sm ws:nw td:none ${
                  current ? "bg:chip c:label fw:600" : "c:hint h:c:label"
                }`}
              >
                {page.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
