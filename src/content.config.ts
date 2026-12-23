import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      listTitle: z.string().optional(),
      excerpt: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      readTime: z.string(),
      author: z.string(),
      category: z.string(),
      image: image(),
      imageAlt: z.string(),
      order: z.number(),
    }),
});

export const collections = { articles };
