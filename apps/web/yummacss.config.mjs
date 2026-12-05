import { defineConfig } from "yummacss";

export default defineConfig({
  source: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}", "./mdx-components.tsx"],
  safelist: [
    "cs:l",
    "cs:d",
    "cs:ld",
    // Classes only referenced inside conditional expressions.
    "tp:d",
    "tdu:200",
    "tp:t",
    "tor:c",
    "o:40",
    "o:50",
    "bg:accent-dim",
    "ttx:0",
    "ttx:3",
  ],
  theme: {
    colors: {
      // shlly is black and white: zinc neutrals, black on white and white on
      // black. The one exception is the code accent and the diff and toast states.
      brand: { light: "#09090b", dark: "#fafafa" },
      accent: { light: "#09090b", dark: "#fafafa" },
      "accent-dim": { light: "#52525b", dark: "#a1a1aa" },
      "on-accent": { light: "#ffffff", dark: "#09090b" },
      border: { light: "#e4e4e7", dark: "#27272a" },
      page: { light: "#ffffff", dark: "#09090b" },
      surface: { light: "#ffffff", dark: "#111113" },
      "surface-2": { light: "#f4f4f5", dark: "#18181b" },
      text: { light: "#09090b", dark: "#fafafa" },
      "text-dim": { light: "#52525b", dark: "#a1a1aa" },

      // The code accent, diff highlights and toast states.
      code: "#2563eb",
      "diff-add": "#86efac",
      "diff-remove": "#fca5a5",
      warning: "#fcd34d",

      // Yumma UI's tokens in shlly's zinc: its controls keep their keycap
      // shadows and borders; the primary fill is solid black, or white in dark mode.
      raised: { light: "#ffffff", dark: "#18181b" },
      well: { light: "#f4f4f5", dark: "#111113" },
      field: { light: "#ffffff", dark: "#111113" },
      fill: { light: "#09090b", dark: "#fafafa" },
      "on-fill": { light: "#ffffff", dark: "#09090b" },
      edge: { light: "#09090b", dark: "#d4d4d8" },
      label: { light: "#09090b", dark: "#fafafa" },
      hint: { light: "#52525b", dark: "#a1a1aa" },
      rim: { light: "#e4e4e7", dark: "#000000" },
      shadow: { light: "#d4d4d8", dark: "#000000" },
      chip: { light: "#f4f4f5", dark: "#27272a" },
      line: { light: "#e4e4e7", dark: "#27272a" },
      // A dashed rule framing the docs' main column.
      dash: { light: "#d4d4d8", dark: "#3f3f46" },
      // The docs' code window: dark in both schemes.
      term: "#18181b",
      "term-dot": "#3f3f46",
      "term-text": "#fafafa",
      "term-dim": "#a1a1aa",
      check: { light: "#09090b", dark: "#fafafa" },
      on: { light: "#09090b", dark: "#fafafa" },
      knob: { light: "#ffffff", dark: "#3f3f46" },
      focus: { light: "#09090b", dark: "#fafafa" },
    },

    states: {
      closing: "[data-ending-style]",
      "from-left": "[data-activation-direction=left]",
      "from-right": "[data-activation-direction=right]",
      hovering: "[data-hovering]",
      opening: "[data-starting-style]",
      resizing: "[data-separator=active]",
      scrolling: "[data-scrolling]",
      swiping: "[data-swiping]",
      indented: "[data-active]",
      nested: "[data-nested-drawer-open]",
    },

    easings: {
      "in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
    },

    keyframes: {
      leave: "from { opacity: 1; scale: 1; }",
      marquee: "to { translate: calc(var(--marquee-shift) * -1) 0; }",
      blink: "0%, 45% { opacity: 1; } 55%, 100% { opacity: 0; }",
      reveal: "from { opacity: 0; filter: blur(4px); }",
      shimmer: "from { mask-position: 100% 0; } to { mask-position: 0 0; }",
      pulse: "0%, 100% { opacity: .5; } 50% { opacity: 1; }",
      shake: "20%, 60% { translate: -8px 0; } 40%, 80% { translate: 8px 0; }",
      slide: "from { translate: -100% 0; } to { translate: 100% 0; }",
      spin: "to { rotate: 360deg; }",
    },

    boxShadow: {
      key: "inset 0 1px 0 light-dark(oklch(1 0 0), oklch(1 0 0 / .11)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .1), oklch(0 0 0 / .45)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .4))",
      "key-fill":
        "inset 0 1px 0 light-dark(oklch(1 0 0 / .14), oklch(1 0 0 / .7)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .25), oklch(0 0 0 / 0)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .2), oklch(0 0 0 / .35))",
      sunk: "inset 0 1px 2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .45))",
      pop: "0 12px 28px -12px light-dark(oklch(0 0 0 / .16), oklch(0 0 0 / .7)), 0 2px 6px -2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .3))",
    },
  },
});
