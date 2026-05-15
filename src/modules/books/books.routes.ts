import { FastifyInstance } from 'fastify';
import { booksController } from './books.controller';

export async function booksRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.register(booksController, { prefix: '/api/books' });
}