import { defineCollection, defineContentConfig, z } from "@nuxt/content"
import { defineSitemapSchema } from "@nuxtjs/sitemap/content"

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
        sitemap: defineSitemapSchema({
          z,
          name: "blog",
          onUrl(url) {
            url.loc = url.loc.replace(/^\/en\//, "/")
          },
        }),
      }),
    }),
    statutes: defineCollection({
      type: "page",
      source: {
        include: "sv/*.md",
        prefix: "",
      },
      schema: z.object({
        adopted: z.string(),
        meeting: z.string(),
      }),
    }),
  },
})
