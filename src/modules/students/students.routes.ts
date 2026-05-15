import { FastifyInstance } from 'fastify';
import { studentsController } from './students.controller';

export async function studentsRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.register(studentsController, { prefix: '/api/students' });
}