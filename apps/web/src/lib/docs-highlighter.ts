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
import limeDark from "tdsh/themes/lime-dark-theme.json";
import limeLight from "tdsh/themes/lime-light-theme.json";

const light = limeLight as unknown as ThemeRegistrationAny;
const dark = limeDark as unknown as ThemeRegistrationAny;

let highlighter: HighlighterCore | undefined;

function get(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [light, dark],
    langs: [shellscript, typescript, tsx, json, markdown, go, sql],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

/** A docs code block as HTML, in tdsh's Lime theme, following the page's light or dark scheme. */
export function highlight(code: string, lang = "text"): string {
  const shiki = get();
  const resolved = isPlainLang(lang) || shiki.getLoadedLanguages().includes(lang) ? lang : "text";
  return shiki.codeToHtml(code.replace(/\n$/, ""), {
    lang: resolved,
    themes: { light: light.name!, dark: dark.name! },
    defaultColor: "light-dark()",
    transformers: [
      {
        pre(node) {
          this.addClassToHast(
            node,
            "m:0 p:4 o:auto fs:sm lh:5 fv:oc:focus fv:os:s fv:ow:2 fv:oo:-2",
          );
          node.properties.style = `${node.properties.style ?? ""};font-family:${MONO_STYLE.fontFamily}`;
        },
      },
    ],
  });
}
