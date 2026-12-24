import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const newsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    author: z.string().default('Tsukache'),
    tags: z.array(z.object({ label: z.string(), color: z.string().optional(), bgColor: z.string().optional() })).optional(),
    summary: z.string(),
  }),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Engine', 'Tool', 'Experience']),
    status: z.string(),
    statusColor: z.string().optional(),
    description: z.string(),
    order: z.number().default(0),
    tags: z.array(z.object({ label: z.string(), color: z.string().optional(), bgColor: z.string().optional() })).optional(),
    
    version: z.string().optional(),
    releaseType: z.string().optional(),
    license: z.string().optional(),
    releaseDate: z.string().optional(),
    downloadLink: z.string().url().optional(),
    repoLink: z.string().url().optional(),
    docsLink: z.string().optional(),
    npmLink: z.string().url().optional(),
  }),
});

const releasesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/releases" }),
  schema: z.object({
    project: z.string(),
    version: z.string(),
    date: z.date(),
    type: z.string(),
    summary: z.string(),
    downloadLink: z.string().url().optional(),
    repoLink: z.string().url().optional(),
    docsLink: z.string().optional()
  }),
});

export const collections = {
  'news': newsCollection,
  'projects': projectsCollection,
  'releases': releasesCollection,
};
