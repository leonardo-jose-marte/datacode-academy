import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courses = defineCollection({
  loader: glob({ pattern: '**/course.md', base: './content/courses' }),
  schema: z.object({
    slug: z.string(),
    referenceFile: z.string().regex(/^[a-z0-9_-]+\.md$/).optional(),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    categorySlug: z.string(),
    level: z.string(),
    duration: z.string(),
    order: z.number(),
    accent: z.string(),
    icon: z.enum(['code', 'web', 'data']),
    technologyIcons: z.array(z.object({
      name: z.string(),
      file: z.enum(['css', 'data-analysis-bi', 'data-architecture', 'databricks', 'excel', 'fabric', 'html', 'js', 'pbi', 'programing', 'python', 'python-data-analysis', 'sql', 'sql-da']),
      extension: z.enum(['jpeg', 'svg']).default('jpeg'),
    })).min(1),
    parts: z.array(z.object({
      title: z.string(),
      duration: z.string(),
      practice: z.string(),
    })).optional(),
    modules: z.array(z.object({
      slug: z.string(),
      order: z.number(),
      part: z.string(),
      title: z.string(),
      summary: z.string(),
      duration: z.string().optional(),
      topics: z.array(z.string()).min(1),
      practice: z.string().optional(),
      deliverable: z.string().optional(),
      optional: z.boolean().optional(),
    })).optional(),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/lessons/*.md', base: './content/courses' }),
  schema: z.object({
    slug: z.string(),
    courseSlug: z.string(),
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    duration: z.string(),
    heroImage: z.string(),
    heroImageAlt: z.string(),
    heroImageCaption: z.string(),
    videoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
    videoTitle: z.string(),
  }),
});

export const collections = { courses, lessons };