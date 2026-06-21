import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['design', 'uiux', 'video', 'it']),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    link: z.string().url().optional(),
    order: z.number().default(0),
  }),
});

const organizations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/organizations' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    period: z.string(),
    logo: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { projects, organizations };
