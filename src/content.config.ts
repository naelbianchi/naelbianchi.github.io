// Décrit les notes Obsidian que le site sait lire.
// Si tu ajoutes un champ dans le modèle de note, ajoute-le aussi ici.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cleanImagePath } from './lib/obsidian.mjs';
import { slugify } from './lib/url';

const projets = defineCollection({
  // Toutes les notes .md du dossier "projets" (sous-dossiers compris)
  loader: glob({
    pattern: '**/*.md',
    base: './projets',
    // L'adresse de la page vient du nom de la note : "Maison du lac.md" -> /projets/maison-du-lac
    generateId: ({ entry }) => slugify(entry.split('/').pop()!.replace(/\.md$/, '')),
  }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      annee: z.coerce.string().optional(),
      lieu: z.string().optional(),
      type: z.string().optional(),
      description: z.string().optional(),
      couverture: z.preprocess(cleanImagePath, image()).optional(),
      ordre: z.number().optional(),
      brouillon: z.boolean().default(false),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: 'a-propos.md', base: '.' }),
  schema: z.object({
    titre: z.string().default('À propos'),
  }),
});

export const collections = { projets, pages };
