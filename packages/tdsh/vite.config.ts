import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/cli.ts"],
    platform: "node",
    format: ["esm"],
  },
});
