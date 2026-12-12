import { describe, expect, it } from "vite-plus/test";
import catalog from "../themes/catalog.json" with { type: "json" };
import { buildThemeCatalog } from "./catalog.ts";

describe("theme catalog", () => {
  it("matches the themes it was read from", async () => {
    // If this fails, run `vpx scripts/theme-catalog.ts` in packages/shully and commit the result.
    expect(catalog).toEqual(await buildThemeCatalog());
  }, 30_000);
});
