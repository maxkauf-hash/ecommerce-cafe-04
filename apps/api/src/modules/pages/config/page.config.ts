// src/config/pages.registry.ts
import { z } from "zod";
import { BlockSchema } from "@monorepo/shared";

// Schéma d'une configuration de page statique dans le code
export const PageConfigSchema = z.object({
  pageTitle: z.string(),
  blocks: z.array(BlockSchema),
});

export type PageConfig = z.infer<typeof PageConfigSchema>;

// Dictionnaire : Slug -> Configuration de la page
export const PAGES_REGISTRY: Record<string, PageConfig> = {
  home: {
    pageTitle: "Bienvenue sur notre plateforme",
    blocks: [
      {
        id: "hero-home",
        type: "HERO_BANNER",
        data: {
          title: "Construisez plus vite",
          subtitle: "Architecture Fastify + Next.js",
        },
      },
      {
        id: "recent-posts",
        type: "LATEST_ARTICLES",
        data: {
          title: "Nos derniers articles",
          limit: 3, // Ce bloc ira chercher 3 articles via Drizzle !
        },
      },
    ],
  },
};
