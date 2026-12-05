export interface Ratio {
  id: string;
  /** Width over height; `undefined` sizes the image to the code. */
  value?: number;
  /** A preset's exact image size, which takes the place of `--scale`. */
  size?: { width: number; height: number };
  label: string;
}

/** The same shapes the website offers, under the same ids. */
export const RATIOS: Ratio[] = [
  { id: "auto", label: "Sized to the code" },
  { id: "1:1", value: 1, label: "Square" },
  { id: "4:3", value: 4 / 3, label: "Landscape" },
  { id: "3:4", value: 3 / 4, label: "Portrait" },
  { id: "16:9", value: 16 / 9, label: "Wide" },
  { id: "9:16", value: 9 / 16, label: "Story" },
  {
    id: "x-post",
    value: 1200 / 675,
    size: { width: 1200, height: 675 },
    label: "X post, 1200 × 675",
  },
  {
    id: "linkedin-post",
    value: 1200 / 627,
    size: { width: 1200, height: 627 },
    label: "LinkedIn post, 1200 × 627",
  },
  {
    id: "instagram-square",
    value: 1,
    size: { width: 1080, height: 1080 },
    label: "Instagram square, 1080 × 1080",
  },
  {
    id: "instagram-story",
    value: 1080 / 1920,
    size: { width: 1080, height: 1920 },
    label: "Instagram story, 1080 × 1920",
  },
];

export const RATIO_IDS = RATIOS.map((ratio) => ratio.id);

export function findRatio(id: string): Ratio | undefined {
  return RATIOS.find((ratio) => ratio.id === id.toLowerCase());
}
