import Fastify from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { jsonSchemaTransform, serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { env } from './common/config/env';
import { healthRoutes } from './modules/health/health.routes';
import { booksRoutes } from './modules/books/books.routes';
import { studentsRoutes } from './modules/students/students.routes';
import { loansRoutes } from './modules/loans/loans.routes';

const start = async () => {
  const server = Fastify({
    logger: true,
  });

  // Set Zod validator and serializer
  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);

  // Use Zod type provider
  server.withTypeProvider<ZodTypeProvider>();

  // Swagger configuration with Zod transform
  await server.register(fastifySwagger, {
    openapi: {
      openapi: '3.0.0',
      info: {
        title: 'Fastify API Test',
        description: 'API de biblioteca con libros, estudiantes y préstamos',
        version: '1.0.0',
      },
      servers: [{ url: `http://localhost:${env.PORT}` }],
    },
    transform: jsonSchemaTransform,
  });

  // Swagger UI
  await server.register(fastifySwaggerUi, {
    routePrefix: '/documentation',
  });

  // Register routes
  server.register(healthRoutes);
  server.register(booksRoutes);
  server.register(studentsRoutes);
  server.register(loansRoutes);

  // 404 handler
  server.setNotFoundHandler((request, reply) => {
    reply.code(404).send({
      success: false,
      error: `Route ${request.method} ${request.url} not found`,
    });
  });

  try {
    await server.listen({ port: parseInt(env.PORT) });
    console.log(`Server running on http://localhost:${env.PORT}`);
    console.log(`Documentation: http://localhost:${env.PORT}/documentation`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();