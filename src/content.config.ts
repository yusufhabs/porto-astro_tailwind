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
    showImageInDetail: z.boolean().default(true),
    galleryLayout: z.enum(['desktop', 'mobile']).default('desktop'),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string().optional(),
          href: z.string().url().optional(),
          hrefLabel: z.string().optional(),
        })
      )
      .default([]),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
    year: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const organizations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/organizations' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string().optional(),
    role: z.string(),
    period: z.string(),
    logo: z.string().optional(),
    logoScale: z.number().optional(),
    highlights: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

const pkl = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pkl' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string().optional(),
    role: z.string(),
    period: z.string(),
    location: z.string().optional(),
    logo: z.string().optional(),
    logoScale: z.number().optional(),
    highlights: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { projects, organizations, pkl };
