import Fastify from 'fastify';
import { env } from './common/config/env';
import { healthRoutes } from './modules/health/health.routes';
import { booksRoutes } from './modules/books/books.routes';
import { studentsRoutes } from './modules/students/students.routes';
import { loansRoutes } from './modules/loans/loans.routes';

const server = Fastify({
  logger: true,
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

const start = async () => {
  try {
    await server.listen({ port: parseInt(env.PORT) });
    console.log(`Server running on http://localhost:${env.PORT}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();