// src/controllers/page.controller.ts
import type { FastifyReply, FastifyRequest } from "fastify";
import { PAGES_REGISTRY } from "../config/page.config.js";
import { resolveBlocks } from "../services/pageResolver.js";

interface GetPageParams {
  slug: string;
}

export async function getPageBySlugHandler(
  request: FastifyRequest<{ Params: GetPageParams }>,
  reply: FastifyReply,
) {
  const { slug } = request.params;

  // 1. Chercher la configuration de la page dans le registre local
  const pageConfig = PAGES_REGISTRY[slug];

  if (!pageConfig) {
    return reply.status(404).send({
      message: `Aucune configuration trouvée pour le slug "${slug}".`,
    });
  }

  // 2. Injecter les données Drizzle dans les blocs dynamiques
  const hydratedBlocks = await resolveBlocks(pageConfig.blocks);

  // 3. Renvoyer le JSON final validé par le schéma de route Zod
  return reply.status(200).send({
    slug,
    pageTitle: pageConfig.pageTitle,
    blocks: hydratedBlocks,
  });
}
