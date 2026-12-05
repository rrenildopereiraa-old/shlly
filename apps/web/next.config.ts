import path from "node:path";
import { withContentCollections } from "@content-collections/next";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      // The editor lived at `/editor` while `/` was a landing page. Its share
      // links still open, query and all, now that the editor is back at `/`.
      { source: "/editor", destination: "/", permanent: true },
      { source: "/docs/index", destination: "/docs", permanent: true },
      { source: "/docs/installation", destination: "/docs", permanent: true },
    ];
  },
  async rewrites() {
    // Every docs page as plain Markdown, for agents: add .md to its address.
    return [
      { source: "/docs.md", destination: "/api/docs-md/index" },
      { source: "/docs/:slug.md", destination: "/api/docs-md/:slug" },
    ];
  },
};

// Turbopack takes plugins by name, since functions can't cross into Rust.
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-frontmatter",
      "remark-gfm",
      "remark-directive",
      path.resolve("src/plugins/remark-callout.mjs"),
    ],
    rehypePlugins: [path.resolve("src/plugins/rehype-code.mjs")],
  },
});

export default withContentCollections(withMDX(nextConfig));
