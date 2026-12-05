import {
  createHighlighterCoreSync,
  type HighlighterCore,
  isPlainLang,
  type ThemeRegistrationAny,
} from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import go from "@shikijs/langs/go";
import json from "@shikijs/langs/json";
import markdown from "@shikijs/langs/markdown";
import shellscript from "@shikijs/langs/shellscript";
import sql from "@shikijs/langs/sql";
import tsx from "@shikijs/langs/tsx";
import typescript from "@shikijs/langs/typescript";
import { MONO_STYLE } from "@/lib/fonts.ts";
import minDark from "@shikijs/themes/min-dark";

// Min Dark: greys and one muted accent, so code stays black and white like the rest of the docs.
const theme = minDark as unknown as ThemeRegistrationAny;

let highlighter: HighlighterCore | undefined;

function get(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [theme],
    langs: [shellscript, typescript, tsx, json, markdown, go, sql],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

/** A docs code block as HTML, on the dark code window in both schemes. */
export function highlight(code: string, lang = "text"): string {
  const shiki = get();
  const resolved = isPlainLang(lang) || shiki.getLoadedLanguages().includes(lang) ? lang : "text";
  return shiki.codeToHtml(code.replace(/\n$/, ""), {
    lang: resolved,
    theme: theme.name!,
    transformers: [
      {
        pre(node) {
          this.addClassToHast(
            node,
            "m:0 p:4 o:auto fs:sm lh:5 fv:oc:focus fv:os:s fv:ow:2 fv:oo:-2",
          );
          // The window behind it sets the background.
          const style = String(node.properties.style ?? "").replace(/background-color:[^;]+;?/, "");
          node.properties.style = `${style};font-family:${MONO_STYLE.fontFamily}`;
        },
      },
    ],
  });
}
