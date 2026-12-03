import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import fp from "fastify-plugin";
import type { FastifyPluginAsync } from "fastify";
import type { OpenAPIV3_1 } from "openapi-types";

const swaggerPlugin: FastifyPluginAsync = async (fastify) => {
  await fastify.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: {
        title: "api-fastify",
        description: "Fastify REST API",
        version: "1.0.0",
      },
      servers: [{ url: "/", description: "Current server" }],
      tags: [
        { name: "System", description: "API health and operational endpoints" },
        { name: "Catalog", description: "Product catalog endpoints" },
        { name: "Categories", description: "Product category endpoints" },
        { name: "Dashboard", description: "Dashboard statistics endpoints" },
        { name: "Documentation", description: "API documentation endpoints" },
      ],
      components: {} as OpenAPIV3_1.ComponentsObject,
      paths,
    },
  });

  await fastify.register(swaggerUi, {
    routePrefix: "/documentation",
    uiConfig: {
      docExpansion: "list",
      deepLinking: true,
      displayOperationId: true,
      filter: true,
      tryItOutEnabled: true,
    },
    staticCSP: true,
  });
};

export default fp(swaggerPlugin, { name: "swagger-plugin" });
