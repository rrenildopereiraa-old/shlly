import { describe, expect, it } from "vite-plus/test";
import { findRatio } from "./ratios.ts";
import { languageForFile, render } from "./render.ts";
import { closest } from "./suggest.ts";
import { resolveTheme, THEME_FAMILIES, themeIds } from "./themes.ts";

const CODE = `export function greet(name: string) {
  return \`Hello, \${name}\`;
}`;

function options(overrides: Partial<Parameters<typeof render>[0]> = {}) {
  return {
    code: CODE,
    lang: "typescript",
    title: "greet.ts",
    theme: resolveTheme("lime", "dark")!,
    padding: 64,
    ratio: findRatio("auto")!,
    format: "png" as const,
    ...overrides,
  };
}

/** A PNG's size, from its header. */
function pngSize(data: Buffer) {
  expect(data.subarray(1, 4).toString()).toBe("PNG");
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

describe("render", () => {
  it("writes a PNG at twice the layout size", async () => {
    const result = await render(options());
    expect(pngSize(result.data)).toEqual({ width: result.width, height: result.height });
    expect(result.width % 2).toBe(0);
    expect(result.height % 2).toBe(0);
  });

  it("writes a preset ratio at its exact size", async () => {
    for (const id of ["x-post", "linkedin-post", "instagram-square", "instagram-story"]) {
      const ratio = findRatio(id)!;
      const result = await render(options({ ratio }));
      expect(pngSize(result.data), id).toEqual(ratio.size);
    }
  });

  it("keeps a ratio's shape", async () => {
    const result = await render(options({ ratio: findRatio("16:9")! }));
    expect(result.width / result.height).toBeCloseTo(16 / 9, 2);
  });

  it("grows with padding", async () => {
    const tight = await render(options({ padding: 0 }));
    const roomy = await render(options({ padding: 100 }));
    expect(roomy.width - tight.width).toBe(400);
  });

  it("writes an SVG", async () => {
    const result = await render(options({ format: "svg" }));
    expect(result.data.toString()).toMatch(/^<svg/);
  });

  it("renders every theme in both modes, and plain text", async () => {
    for (const family of THEME_FAMILIES) {
      for (const mode of ["light", "dark"] as const) {
        const result = await render(options({ theme: resolveTheme(family.id, mode)! }));
        expect(result.data.length, `${family.id} ${mode}`).toBeGreaterThan(0);
      }
    }
    const plain = await render(options({ lang: "text" }));
    expect(plain.data.length).toBeGreaterThan(0);
  });
});

describe("themes", () => {
  it("resolves every id people can type", () => {
    for (const id of themeIds()) expect(resolveTheme(id, "dark"), id).toBeDefined();
    expect(themeIds()).toContain("lime-light");
    expect(resolveTheme("nope", "dark")).toBeUndefined();
  });
});

describe("languageForFile", () => {
  it("knows a language by its extension or alias", () => {
    expect(languageForFile("app.ts")).toBe("typescript");
    expect(languageForFile("main.rs")).toBe("rust");
    expect(languageForFile("README.md")).toBe("markdown");
    expect(languageForFile("Dockerfile")).toBe("text");
    expect(languageForFile("notes.unknownext")).toBe("text");
  });
});

describe("closest", () => {
  it("prefers what starts with the input, then the fewest edits", () => {
    expect(closest("lim", ["nord", "lime", "lime-dark"])).toEqual(["lime", "lime-dark"]);
    expect(closest("drak", ["dark", "light"])).toEqual(["dark"]);
    expect(closest("zzzzzz", ["lime", "nord"])).toEqual([]);
  });
});
