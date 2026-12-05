import { createDefaultImport, defineCollection, defineConfig } from "@content-collections/core";
import type { ComponentType } from "react";
import { z } from "zod";

const docs = defineCollection({
  name: "docs",
  directory: "src/content/docs",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
  transform: (doc) => ({
    ...doc,
    slug: doc._meta.path,
    mdx: createDefaultImport<ComponentType>(`@/content/docs/${doc._meta.path}.mdx`),
  }),
});

export default defineConfig({
  content: [docs],
  hooks: {
    // The collection imports every page's MDX, so importing it from a client component must fail the build.
    writer: [
      ({ fileType, content }) => ({
        content:
          fileType === "javascript"
            ? content.replace("\n\n", '\n\nimport "server-only";\n')
            : content,
      }),
    ],
  },
});
