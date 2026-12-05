import { highlight } from "@/lib/docs-highlighter.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { CopyButton } from "./copy-button.tsx";

interface Props {
  code?: string;
  lang?: string;
  title?: string;
}

const LANG_LABELS: Record<string, string> = {
  bash: "Terminal",
  sh: "Terminal",
  shell: "Terminal",
  text: "Output",
};

/** A fenced code block: a dark window, three dots and its name, in a light frame. */
export function Code({ code = "", lang, title }: Props) {
  const label = title ?? (lang ? (LANG_LABELS[lang] ?? lang) : undefined);
  return (
    <figure className="my:6 mx:0 p:1 br:xl bw:1 bs:s bc:line bg:chip">
      <div className="o:h br:lg bg:term c:term-text">
        <figcaption className="d:f ai:c g:2 h:10 pl:4 pr:2">
          <span className="d:b w:2 h:2 br:9999 bg:term-dot" aria-hidden="true" />
          <span className="d:b w:2 h:2 br:9999 bg:term-dot" aria-hidden="true" />
          <span className="d:b w:2 h:2 br:9999 bg:term-dot" aria-hidden="true" />
          {label && (
            <span className="ml:2 c:term-dim fs:xs" style={MONO_STYLE}>
              {label}
            </span>
          )}
          <span className="ml:auto">
            <CopyButton code={code} />
          </span>
        </figcaption>
        <div dangerouslySetInnerHTML={{ __html: highlight(code, lang) }} />
      </div>
    </figure>
  );
}
