import type { MetadataRoute } from "next";
import { docHref, docs } from "@/lib/docs.ts";
import { site } from "@/lib/site.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  return docs.map((doc) => ({
    url: `${site.url}${docHref(doc.slug)}`,
    changeFrequency: "monthly",
  }));
}
