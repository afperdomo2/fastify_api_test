import { FastifyInstance } from 'fastify';
import { healthController } from './health.controller';

export async function healthRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/health', healthController);
}