import type { Metadata } from "next";
import { DocPage } from "@/components/doc-page.tsx";
import { findDoc } from "@/lib/docs.ts";

const page = findDoc("")!;

export const metadata: Metadata = {
  title: "Docs",
  description: page.summary,
  alternates: { canonical: "/docs" },
};

export default function DocsIndex() {
  return <DocPage page={page} />;
}
