import { FastifyInstance } from 'fastify';
import { loansController } from './loans.controller';

export async function loansRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.register(loansController, { prefix: '/api/loans' });
}