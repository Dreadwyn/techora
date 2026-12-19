import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.string(),
    title: z.string().min(10).max(90),
    description: z.string().min(40).max(170),
    category: z.enum([
      'windows',
      'hardware',
      'software',
      'internet',
      'security',
      'troubleshooting',
      'productivity',
      'buying-guides',
    ]),
    subcategory: z.string(),
    author: z.string().default('Editorial Team'),
    status: z.enum(['draft', 'review', 'published']).default('published'),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    os: z.string().optional(),
    verifiedOsVersion: z.string().optional(),
    lastChecked: z.coerce.date().optional(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    locale: z.enum(['en', 'ru']).default('en'),
    tags: z.array(z.string()).default([]),
    adminRights: z.boolean().default(false),
    risks: z.enum(['low', 'medium', 'high']).default('low'),
    expectedResult: z.string().optional(),
    alternativeMethod: z.string().optional(),
    featuredImage: z.string().optional(),
    canonical: z.string().url().optional(),
    quickAnswer: z.string().optional(),
    popular: z.boolean().default(false),
    relatedGuides: z.array(z.string()).default([]),
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    changelog: z
      .array(
        z.object({
          date: z.string(),
          note: z.string(),
        })
      )
      .default([]),
  }),
});

const authors = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    expertise: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, authors };
