export interface SidebarSection {
  title: string;
  items: string[];
}

/** The docs' reading order. Every page in src/content/docs appears here exactly once. */
export const sidebarConfig: { docs: SidebarSection[] } = {
  docs: [
    { title: "Get started", items: ["installation", "agents"] },
    { title: "Reference", items: ["render", "themes", "ratios"] },
  ],
};
