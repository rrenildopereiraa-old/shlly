import { visit } from "unist-util-visit";

/**
 * Hands every fenced code block to the `<Code>` component as its source, so
 * the block is highlighted on the server with shlly's own theme.
 * A fence's meta can name it: ```ts title="app.ts"
 */
export default function rehypeCode() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "pre") return;

      const codeEl = node.children?.find((child) => child.tagName === "code");
      if (!codeEl) return;

      const meta = codeEl.data?.meta ?? "";
      const title =
        typeof meta === "string" ? meta.match(/title=["']([^"']+)["']/)?.[1] : undefined;
      const langClass = codeEl.properties?.className?.find?.(
        (name) => typeof name === "string" && name.startsWith("language-"),
      );
      const code = (codeEl.children ?? [])
        .filter((child) => child.type === "text")
        .map((child) => child.value)
        .join("");

      node.tagName = "Code";
      node.children = [];
      node.properties = {
        code,
        ...(title ? { title } : {}),
        ...(langClass ? { lang: langClass.replace("language-", "") } : {}),
      };
    });
  };
}
