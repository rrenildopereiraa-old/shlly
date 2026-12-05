"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Input } from "@base-ui/react/input";
import { IconCornerDownLeft, IconFileText, IconHash, IconSearch } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useState } from "react";
import { search, type SearchEntry } from "@/lib/search.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";

const FOCUS = "fv:oc:focus fv:os:s fv:ow:2 fv:oo:2";

/** The words of the query in a piece of text, marked. */
function Highlight({ text, query }: { text: string; query: string }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return text;
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="bg:transparent c:label fw:600">
        {part}
      </mark>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** A search button for the header, and the dialog it opens: also on ⌘K, Ctrl K or /. */
export function DocsSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const [mac, setMac] = useState(true);
  const results = useMemo(() => search(entries, query), [entries, query]);

  useEffect(() => {
    setMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, [contenteditable='true']");
      if (
        (event.key === "k" && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" && !typing)
      ) {
        event.preventDefault();
        setOpen((current) => !current || event.key === "/");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setHighlighted(0);
    }
  }, [open]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: highlighted is the scroll trigger, read from the DOM
  useEffect(() => {
    document.querySelector("[data-search-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [highlighted]);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Search the docs"
        className={`d:f ai:c g:2 h:8 px:2 @md:pl:3 @md:pr:1 @md:w:48 br:9999 bw:1 bs:s bc:line bg:chip c:hint fs:sm c:p h:c:label ${FOCUS}`}
      >
        <IconSearch size={15} stroke={1.8} className="fs:0" />
        <span className="d:none @md:d:b">Search</span>
        <kbd
          className="d:none @md:d:b ml:auto px:2 br:9999 bw:1 bs:s bc:line bg:page fs:xs c:hint"
          style={MONO_STYLE}
        >
          {mac ? "⌘K" : "Ctrl K"}
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="p:f i:0 zi:80 bg:page/70 bf-b:sm tp:o tdu:200 opening:o:0 closing:o:0 @prm:tp:none" />
        <Dialog.Popup
          aria-label="Search the docs"
          className="p:f t:16 @md:t:24 l:50% ttx:-half zi:90 w:144 max-w:calc(100%-2rem) o:h br:xl bw:1 bs:s bc:line bg:surface bs-o:pop tp:ot tdu:200 opening:o:0 opening:s:97 closing:o:0 closing:s:97 @prm:tp:none"
        >
          <div className="d:f ai:c g:3 px:4 h:14 bbw:1 bs:d bc:dash">
            <IconSearch size={18} stroke={1.8} className="fs:0 c:hint" />
            <Input
              autoFocus
              value={query}
              aria-label="Search"
              onChange={(event) => {
                setQuery(event.target.value);
                setHighlighted(0);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setHighlighted((index) => Math.min(index + 1, results.length - 1));
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  setHighlighted((index) => Math.max(index - 1, 0));
                } else if (event.key === "Enter" && results[highlighted]) {
                  event.preventDefault();
                  go(results[highlighted].href);
                }
              }}
              placeholder="Search the docs..."
              className="f:1 min-w:0 fs:md bg:transparent bw:0 os:none p:0 c:label p::c:hint"
            />
            <Dialog.Close
              className={`px:2 br:9999 bw:1 bs:s bc:line bg:page fs:xs c:hint c:p h:c:label ${FOCUS}`}
              style={MONO_STYLE}
            >
              Esc
            </Dialog.Close>
          </div>
          <div className="max-h:96 oy:auto p:2">
            {query.trim() === "" ? (
              <p className="m:0 px:3 py:6 ta:c fs:sm c:hint">
                Search flags, themes, ratios and more.
              </p>
            ) : results.length === 0 ? (
              <p className="m:0 px:3 py:6 ta:c fs:sm c:hint">No results for “{query.trim()}”</p>
            ) : (
              <ul className="m:0 p:0 lst:none d:f fd:c g:1">
                {results.map((result, index) => (
                  <li key={result.href}>
                    <a
                      href={result.href}
                      onClick={(event) => {
                        event.preventDefault();
                        go(result.href);
                      }}
                      onMouseMove={() => setHighlighted(index)}
                      data-search-highlighted={index === highlighted ? "" : undefined}
                      className={`d:f g:3 px:3 py:2 br:lg td:none ${index === highlighted ? "bg:chip" : ""}`}
                    >
                      {result.heading ? (
                        <IconHash size={16} stroke={1.8} className="fs:0 mt:1 c:hint" />
                      ) : (
                        <IconFileText size={16} stroke={1.8} className="fs:0 mt:1 c:hint" />
                      )}
                      <span className="d:f fd:c g:1 min-w:0 f:1">
                        <span className="fs:sm c:label fw:500">
                          {result.heading ? (
                            <>
                              <span className="c:hint fw:400">{result.page} / </span>
                              <Highlight text={result.heading} query={query} />
                            </>
                          ) : (
                            <Highlight text={result.page} query={query} />
                          )}
                        </span>
                        {result.snippet && (
                          <span className="fs:xs c:hint lh:4 o:h to:e ws:nw">
                            <Highlight text={result.snippet} query={query} />
                          </span>
                        )}
                      </span>
                      {index === highlighted && (
                        <IconCornerDownLeft size={14} stroke={1.8} className="fs:0 as:c c:hint" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
