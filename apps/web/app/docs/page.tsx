import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/article.tsx";
import { findDoc } from "@/lib/docs.ts";

const doc = findDoc("index")!;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/docs" },
};

export default function DocsIndex() {
  return <DocArticle doc={doc} />;
}
