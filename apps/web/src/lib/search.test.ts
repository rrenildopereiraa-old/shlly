import { describe, expect, it } from "vite-plus/test";
import { plainText, search, slugify, splitPage } from "./search";

const page = `Intro about \`--theme\`.

## Light and dark

Use [Themes](/docs/themes) with **mode**.

\`\`\`bash
# not a heading
shlly app.ts -m light
\`\`\`

### Exit codes

| Code | Meaning |
| ---- | ------- |
| \`1\`  | Failed  |
`;

describe("docs search", () => {
  const entries = splitPage("Render", "/docs/render", page);

  it("splits a page at its headings, not at comments in code", () => {
    expect(entries.map((entry) => entry.heading)).toEqual([
      undefined,
      "Light and dark",
      "Exit codes",
    ]);
    expect(entries[1]!.href).toBe("/docs/render#light-and-dark");
    expect(entries[1]!.text).toContain("not a heading");
  });

  it("strips Markdown down to its words", () => {
    expect(plainText("Use [Themes](/docs/themes) with **mode**.")).toBe("Use Themes with mode.");
    expect(entries[2]!.text).toBe("Code Meaning 1 Failed");
    expect(plainText("- Run `npx`, or **this**.")).toBe("Run npx, or this.");
  });

  it("matches every word, best in headings", () => {
    expect(search(entries, "light")[0]!.heading).toBe("Light and dark");
    expect(search(entries, "exit failed").map((result) => result.heading)).toEqual(["Exit codes"]);
    expect(search(entries, "nothing here")).toEqual([]);
    expect(search(entries, "  ")).toEqual([]);
  });

  it("cuts a snippet around the match", () => {
    const [result] = search(
      [{ page: "P", href: "/", text: `${"a ".repeat(60)}needle end` }],
      "needle",
    );
    expect(result!.snippet.startsWith("…")).toBe(true);
    expect(result!.snippet).toContain("needle");
  });

  it("slugs headings as the page anchors them", () => {
    expect(slugify("What’s new: v2")).toBe("whats-new-v2");
  });
});
