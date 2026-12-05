import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticle } from "@/components/docs/article.tsx";
import { docHref, docs, findDoc } from "@/lib/docs.ts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/** Every page but index.mdx, which is /docs itself. */
export function generateStaticParams() {
  return docs.filter((doc) => doc.slug !== "index").map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = findDoc((await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: docHref(doc.slug) },
  };
}

export default async function DocPage({ params }: Props) {
  const doc = findDoc((await params).slug);
  if (!doc || doc.slug === "index") notFound();
  return <DocArticle doc={doc} />;
}
