import Fastify, { type FastifyInstance } from "fastify";
import helmet from "@fastify/helmet";

import authPlugin from "./modules/cores/auth/auth.plugin.js";
import configPlugin from "./modules/cores/config/config.plugin.js";
import corsPlugin from "./modules/cores/cors/cors.plugin.js";
import databasePlugin from "./modules/cores/database/database.plugin.js";
import errorHandlerPlugin from "./plugins/error-handler.plugin.js";
import notFoundPlugin from "./plugins/not-found.plugin.js";
import swaggerPlugin from "./plugins/swagger.plugin.js";
import "./types/fastify.js";
import { storagePlugin } from "./modules/cores/storage/storage.plugin.js";
import { pageRoutes } from "./modules/pages/routes/pages.routes.js";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import z from "zod";

export const buildApp = async (): Promise<FastifyInstance> => {
  const app = Fastify({ logger: true });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(configPlugin);
  await app.register(databasePlugin);
  await app.register(storagePlugin);
  await app.register(authPlugin);
  await app.register(corsPlugin);
  await app.register(helmet);
  await app.register(errorHandlerPlugin);
  await app.register(notFoundPlugin);
  await app.register(swaggerPlugin);
  await app.register(pageRoutes);

  app.get(
    "/health",
    {
      schema: {
        response: {
          200: z.object({
            status: z.literal("ok"),
          }),
        },
      },
    },
    async () => ({ status: "ok" }),
  );

  return app;
};
