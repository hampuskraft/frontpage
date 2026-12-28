import { defineCollection, defineContentConfig, z } from "@nuxt/content"

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "blog/**",
      schema: z.object({
        author: z.string(),
        date: z.string(),
        locale: z.enum(["en", "sv"]),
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
