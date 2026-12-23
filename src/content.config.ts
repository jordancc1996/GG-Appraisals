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

const education = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/education" }),
  schema: z.object({
    title: z.string(),
    heading: z.string(),
    description: z.string(),
    ogImage: z.string(),
    breadcrumb: z.string(),
    layout: z.enum(["detail", "simple"]),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/faqs" }),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    slug: z.string(),
    category: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    id: z.number(),
    title: z.string(),
    excerpt: z.string(),
    content: z.string(),
    date: z.string(),
    isoDate: z.string(),
    readTime: z.string(),
    author: z.string(),
    featured: z.boolean(),
  }),
});

export const collections = { articles, education, faqs, blog };
