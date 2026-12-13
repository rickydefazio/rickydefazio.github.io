import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    url: z.url(),
    source: z.url().optional(),
    category: z.enum(['Client', 'Personal']),
    order: z.number().int(),
    screenshot: image(),
    alt: z.string(),
    color: z.enum(['clay', 'coral', 'gold', 'violet']),
    testimonial: z.object({
      quote: z.string(),
      name: z.string(),
      avatar: image(),
    }).optional(),
  }),
});

export const collections = { projects };
