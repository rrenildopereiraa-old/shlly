"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MONO_STYLE } from "@/lib/fonts.ts";

interface Heading {
  id: string;
  text: string;
  level: number;
}

/** The open page's sections, read from its headings, with the one in view marked. */
export function TableOfContents() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"),
    );
    setHeadings(
      elements.map((el) => ({
        id: el.id,
        text: el.textContent ?? "",
        level: Number(el.tagName[1]),
      })),
    );
    setCurrent(elements[0]?.id);

    // The heading nearest the top of the screen is the section being read.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="On this page" className="d:f fd:c g:3">
      <h2 className="m:0 c:hint fs:xs fw:400 tt:u ls:2" style={MONO_STYLE}>
        On this page
      </h2>
      <ul className="d:f fd:c m:0 p:0 lst:none blw:1 bs:s bc:line">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`d:b py:1 fs:sm td:none ml:-px blw:1 bs:s fv:oc:focus fv:os:s fv:ow:2 ${
                heading.level === 3 ? "pl:6" : "pl:3"
              } ${current === heading.id ? "bc:label c:label fw:600" : "bc:transparent c:hint h:c:label"}`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
