import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { PageResponseSchema } from "@monorepo/shared";
import { PAGES_REGISTRY } from "../config/page.config.js";
import { resolveBlocks } from "../services/pageResolver.js";

export async function pageRoutes(app: FastifyInstance) {
  const server = app.withTypeProvider<ZodTypeProvider>();

  server.get(
    "/pages/:slug",
    {
      schema: {
        params: z.object({ slug: z.string() }),
        response: {
          200: PageResponseSchema,
          404: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { slug } = request.params;

      // 1. Récupérer la configuration de la page depuis le registre local
      const pageConfig = PAGES_REGISTRY[slug];
      if (!pageConfig) {
        return reply.status(404).send({ message: "Page introuvable" });
      }

      // 2. Injecter les données dynamiques (Drizzle) dans les blocs
      const hydratedBlocks = await resolveBlocks(pageConfig.blocks);

      // 3. Renvoyer le JSON prêt pour Next.js
      return {
        slug,
        pageTitle: pageConfig.pageTitle,
        blocks: hydratedBlocks,
      };
    },
  );
}
