import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    targetKeyword: z.string(),
    tags: z.array(z.string()),
  }),
});

const services = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    targetKeyword: z.string(),
    audience: z.string(),
    problem: z.string(),
    whatIncluded: z.array(z.string()),
    faq: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    ctaType: z.enum(["audit", "call", "form"]),
  }),
});

const portfolio = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const caseStudies = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    clientType: z.string(),
    challenge: z.string(),
    solution: z.string(),
    result: z.string(),
    heroImage: z.string(),
  }),
});

export const collections = {
  blog,
  "case-studies": caseStudies,
  services,
};
