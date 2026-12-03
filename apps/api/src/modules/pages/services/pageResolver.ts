import type { Block } from "@monorepo/shared";

// Dictionnaire des résolveurs sans dépendance BDD
const RESOLVERS: Record<string, (data: any) => Promise<any>> = {
  LATEST_ARTICLES: async (data) => {
    const mockArticles = [
      { id: 1, title: "Premier article de test", slug: "premier-article" },
      {
        id: 2,
        title: "Architecture Fastify & Next.js",
        slug: "fastify-nextjs",
      },
      { id: 3, title: "Server-Driven UI en pratique", slug: "sdui-pratique" },
    ].slice(0, data.limit || 3);

    return { ...data, articles: mockArticles };
  },
};

export async function resolveBlocks(blocks: Block[]): Promise<Block[]> {
  return Promise.all(
    blocks.map(async (block) => {
      const resolver = RESOLVERS[block.type];
      if (!resolver) return block;

      const resolvedData = await resolver(block.data);
      return { ...block, data: resolvedData } as Block;
    }),
  );
}
