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

/** A fenced code block, drawn like a tdsh window: a tab with its name, the code in Lime. */
export function Code({ code = "", lang, title }: Props) {
  const label = title ?? (lang ? (LANG_LABELS[lang] ?? lang) : undefined);
  return (
    <figure className="my:6 mx:0 o:h br:xl bw:1 bs:s bc:line bg:surface">
      <figcaption className="d:f ai:c jc:sb g:2 h:10 pl:4 pr:2 bbw:1 bs:s bc:line">
        <span className="d:f ai:c g:2">
          <span className="d:b w:2 h:2 br:9999 bg:brand" aria-hidden="true" />
          <span className="c:hint fs:xs" style={MONO_STYLE}>
            {label ?? "Code"}
          </span>
        </span>
        <CopyButton code={code} />
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: highlight(code, lang) }} />
    </figure>
  );
}
