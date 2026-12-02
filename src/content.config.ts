import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    /** Ingressi: näkyy listauksessa, etusivulla ja RSS-syötteessä. */
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Kirjoitus näkyy vain tämän kielen blogissa ja etusivulla. */
    lang: z.enum(["fi", "en"]).default("fi"),
    /** Aiheet, joista muodostetaan kaksisuuntainen linkki sovellukseen. */
    topics: z.array(z.object({
      type: z.enum(["planet", "sign", "house", "tarot", "archon", "aspect", "occult"]),
      id: z.union([z.string(), z.number()]).optional(),
    })).default([]),
    /** draft: true = luonnos. Luonnokset eivät tule julkiseen sivustoon (ks. UUSI-BLOGIKIRJOITUS.md). */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
