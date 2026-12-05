import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { OPTIONS } from "./args.ts";
import { RATIOS } from "./ratios.ts";
import { THEME_FAMILIES } from "./themes.ts";

const DOCS = new URL("../../../apps/web/src/content/docs/", import.meta.url);
const read = (page: string) => readFileSync(new URL(`${page}.mdx`, DOCS), "utf8");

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
});
