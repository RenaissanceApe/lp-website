// Content collections. Recipe for a new article: _docs/ASTRO.md, "Adding a Field Note".
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* One entry per article per language: src/content/field-notes/<lang>/<slug>.md, built to
   <lang>/field-notes/<slug>.html (English at the root). The body is the article text
   (HTML blocks or Markdown); everything around it comes from src/layouts/FieldNote.astro. */
const fieldNotes = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/field-notes' }),
  schema: z.object({
    title: z.string(),                       // the headline: <title>, og:title, hub list, JSON-LD
    heading: z.string().optional(),          // the <h1> as HTML when it differs (a <br>); default title
    description: z.string(),                 // meta description, og:description, JSON-LD
    lede: z.string(),                        // the paragraph under the <h1>
    excerpt: z.string().optional(),          // the hub's summary; default lede
    published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    readMinutes: z.number().int().positive(),
    category: z.enum(['article', 'case-study']).default('article'),
    ogImage: z.string().default('images/og-image.jpg'),  // a path from the site root
    ogImageAlt: z.string().optional(),       // default: the language's default alt
    ctaLabel: z.string().optional(),         // the one green button after the body
    ctaHref: z.string().optional(),
    author: z.string().default('Ricardo Bedulho'),
  }),
});

export const collections = { fieldNotes };
