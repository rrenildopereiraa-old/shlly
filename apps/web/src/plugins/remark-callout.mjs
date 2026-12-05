import { visit } from "unist-util-visit";

const KINDS = new Set(["note", "warning"]);

/** `:::note` and `:::warning` blocks become a `<Callout>`, `:::note[Title]` with a title. */
export default function remarkCallout() {
  return (tree) => {
    visit(tree, "containerDirective", (node) => {
      if (!KINDS.has(node.name)) return;

      const [first] = node.children;
      const labelled = first?.data?.directiveLabel === true;
      const title = labelled ? toText(first) : undefined;
      if (labelled) node.children = node.children.slice(1);

      node.data = {
        ...node.data,
        hName: "Callout",
        hProperties: { kind: node.name, ...(title ? { title } : {}) },
      };
    });
  };
}

function toText(node) {
  if (node.value) return node.value;
  return (node.children ?? []).map(toText).join("");
}
