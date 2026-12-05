import { docMarkdown, docs, findDoc } from "@/lib/docs.ts";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

/** A docs page as plain Markdown, served at /docs/<slug>.md. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const doc = findDoc((await params).slug);
  if (!doc) return new Response("Not found", { status: 404 });
  return new Response(docMarkdown(doc), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
