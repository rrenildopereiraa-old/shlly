import { readdirSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { OPTIONS, parse } from "./args.ts";
import { DOC_IDS, DOCS_DIR, readDoc as read } from "./pages.ts";
import { RATIOS } from "./ratios.ts";
import { THEME_FAMILIES } from "./themes.ts";

/** The docs list what the CLI accepts, so adding a flag, theme or ratio means documenting it. */
describe("docs", () => {
  it("lists every flag with its short name", () => {
    const render = read("render");
    for (const [name, option] of Object.entries(OPTIONS)) {
      expect(render).toMatch(new RegExp(`--${name}\\b`));
      if ("short" in option) expect(render).toContain(`\`-${option.short}\``);
    }
  });

  it("lists every theme", () => {
    const themes = read("themes");
    for (const family of THEME_FAMILIES) expect(themes).toContain(`| \`${family.id}\``);
  });

  it("lists every ratio", () => {
    const ratios = read("ratios");
    for (const ratio of RATIOS) expect(ratios).toContain(`| \`${ratio.id}\``);
  });

  it("has a page for every id, and only those", () => {
    const files = readdirSync(DOCS_DIR).filter((file) => file.endsWith(".md"));
    expect(files.map((file) => file.slice(0, -3)).sort()).toEqual([...DOC_IDS].sort());
  });

  it("links only to pages that exist", () => {
    for (const id of DOC_IDS) {
      for (const [, target] of read(id).matchAll(/\]\(\.\/([a-z-]+)\.md\)/g)) {
        expect(DOC_IDS, `${id}.md links to ${target}.md`).toContain(target);
      }
    }
  });

  it("opens a page with shully docs", () => {
    expect(parse(["docs"])).toEqual({ kind: "docs", json: false });
    expect(parse(["docs", "Themes.md", "--json"])).toEqual({
      kind: "docs",
      json: true,
      page: "themes",
    });
    expect(() => parse(["docs", "theme"])).toThrow(/No docs page "theme"\. Did you mean "themes"/);
  });
});
