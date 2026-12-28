import { defineCollection, defineContentConfig, z } from "@nuxt/content"

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "*/blog/*.md",
      schema: z.object({
        author: z.string(),
        date: z.string(),
        locale: z.string(),
        tags: z.array(z.string()).default([]),
        slug: z.string(),
      }),
    }),
    statutes: defineCollection({
      type: "page",
      source: "statutes.md",
      schema: z.object({
        adopted: z.string(),
        meeting: z.string(),
      }),
    }),
  },
})
