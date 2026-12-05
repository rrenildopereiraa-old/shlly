import { DOC_PAGES, findDoc, readDoc } from "@/lib/docs.ts";

// Served at /docs/<page>.md (and /docs.md) through the rewrites in next.config.ts.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_PAGES.map((page) => ({ slug: page.slug || "index" }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findDoc(slug === "index" ? "" : slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(readDoc(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
