import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The editor lived at `/editor` while `/` was a landing page. Its share
    // links still open, query and all, now that the editor is back at `/`.
    return [{ source: "/editor", destination: "/", permanent: true }];
  },
  async rewrites() {
    // Every docs page as plain Markdown, for agents: add .md to its address.
    return [
      { source: "/docs.md", destination: "/docs-md/index" },
      { source: "/docs/:slug.md", destination: "/docs-md/:slug" },
    ];
  },
};

export default nextConfig;
