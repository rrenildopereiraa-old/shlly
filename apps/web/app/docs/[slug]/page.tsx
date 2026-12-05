import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/doc-page.tsx";
import { DOC_PAGES, docHref, findDoc } from "@/lib/docs.ts";

// Only the pages in DOC_PAGES exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_PAGES.filter((page) => page.slug).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const page = findDoc((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
    alternates: { canonical: docHref(page) },
  };
}

export default async function Doc({ params }: { params: Promise<{ slug: string }> }) {
  const page = findDoc((await params).slug);
  if (!page) notFound();
  return <DocPage page={page} />;
}
