import { z } from "zod";

// Exemple d'un bloc statique
const HeroBlockSchema = z.object({
  id: z.string(),
  type: z.literal("HERO_BANNER"),
  data: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

// Exemple d'un bloc dynamique (contient les données injectées par la BDD)
const LatestArticlesBlockSchema = z.object({
  id: z.string(),
  type: z.literal("LATEST_ARTICLES"),
  data: z.object({
    title: z.string(),
    limit: z.number(),
    articles: z
      .array(
        z.object({
          id: z.number(),
          title: z.string(),
          slug: z.string(),
        }),
      )
      .optional(), // Optionnel avant résolution, rempli après
  }),
});

// Union de tous les blocs possibles
export const BlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema,
  LatestArticlesBlockSchema,
]);

export const PageResponseSchema = z.object({
  slug: z.string(),
  pageTitle: z.string(),
  blocks: z.array(BlockSchema),
});

export type Block = z.infer<typeof BlockSchema>;
