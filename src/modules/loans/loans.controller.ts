import { FastifyInstance } from 'fastify';
import { loansService } from './loans.service';
import { sendSuccess, sendError, sendNotFound, sendCreated } from '../../common/utils/response';
import {
  CreateLoanSchema,
  ErrorSchema,
  LoanListResponseSchema,
  LoanParamsSchema,
  LoanQuerySchema,
  LoanResponseSchema,
  LoanStatsSchema,
  ReturnLoanSchema,
} from './loans.types';

export async function loansController(fastify: FastifyInstance): Promise<void> {
  // GET /api/loans - Listar todos los préstamos
  fastify.get<{ Querystring: typeof LoanQuerySchema }>(
    '/',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Listar préstamos',
        description: 'Retorna una lista paginada de todos los préstamos del sistema',
        querystring: LoanQuerySchema,
        response: {
          200: LoanListResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      const { page, limit } = request.query as any;
      const result = await loansService.getAll(page, limit);
      return sendSuccess(reply, result);
    }
  );

  // GET /api/loans/stats - Estadísticas de préstamos
  fastify.get(
    '/stats',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Estadísticas de préstamos',
        description: 'Retorna统计数据 de préstamos: total, activos y vencidos',
        response: {
          200: LoanStatsSchema,
        },
      },
    },
    async (_request, reply) => {
      const stats = await loansService.getStats();
      return sendSuccess(reply, stats);
    }
  );

  // GET /api/loans/overdue - Préstamos vencidos
  fastify.get(
    '/overdue',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Préstamos vencidos',
        description: 'Retorna todos los préstamos que han vencido y no han sido devueltos',
        response: {
          200: z.array(LoanResponseSchema),
          400: ErrorSchema,
        },
      },
    },
    async (_request, reply) => {
      const overdue = await loansService.getOverdueLoans();
      return sendSuccess(reply, overdue);
    }
  );

  // GET /api/loans/active - Préstamos activos
  fastify.get(
    '/active',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Préstamos activos',
        description: 'Retorna todos los préstamos que están actualmente activos',
        response: {
          200: z.array(LoanResponseSchema),
          400: ErrorSchema,
        },
      },
    },
    async (_request, reply) => {
      const active = await loansService.getActiveLoans();
      return sendSuccess(reply, active);
    }
  );

  // GET /api/loans/:id - Obtener un préstamo por ID
  fastify.get<{ Params: typeof LoanParamsSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Obtener un préstamo',
        description: 'Retorna los detalles de un préstamo específico por su ID',
        params: LoanParamsSchema,
        response: {
          200: LoanResponseSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const loan = await loansService.getById((request.params as any).id);
        return sendSuccess(reply, loan);
      } catch (error) {
        return sendNotFound(reply, (error as Error).message);
      }
    }
  );

  // GET /api/loans/student/:studentId - Préstamos por estudiante
  fastify.get(
    '/student/:studentId',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Préstamos por estudiante',
        description: 'Retorna todos los préstamos de un estudiante específico',
        params: z.object({ studentId: z.string().describe('ID del estudiante') }),
        response: {
          200: z.array(LoanResponseSchema),
        },
      },
    },
    async (request, reply) => {
      const loans = await loansService.getByStudent((request.params as any).studentId);
      return sendSuccess(reply, loans);
    }
  );

  // GET /api/loans/book/:bookId - Préstamos por libro
  fastify.get(
    '/book/:bookId',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Préstamos por libro',
        description: 'Retorna todos los préstamos de un libro específico',
        params: z.object({ bookId: z.string().describe('ID del libro') }),
        response: {
          200: z.array(LoanResponseSchema),
        },
      },
    },
    async (request, reply) => {
      const loans = await loansService.getByBook((request.params as any).bookId);
      return sendSuccess(reply, loans);
    }
  );

  // POST /api/loans - Crear un nuevo préstamo
  fastify.post<{ Body: typeof CreateLoanSchema }>(
    '/',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Crear préstamo',
        description: 'Crea un nuevo préstamo de libro a un estudiante',
        body: CreateLoanSchema,
        response: {
          201: LoanResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const loan = await loansService.create(request.body as any);
        return sendCreated(reply, loan);
      } catch (error) {
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );

  // POST /api/loans/:id/return - Devolver un libro
  fastify.post<{ Params: typeof LoanParamsSchema; Body: typeof ReturnLoanSchema }>(
    '/:id/return',
    {
      schema: {
        tags: ['Loans'],
        summary: 'Devolver libro',
        description: 'Registra la devolución de un libro prestado',
        params: LoanParamsSchema,
        body: ReturnLoanSchema,
        response: {
          200: LoanResponseSchema,
          400: ErrorSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const loan = await loansService.returnBook((request.params as any).id, request.body as any);
        return sendSuccess(reply, loan);
      } catch (error) {
        if ((error as Error).message === 'Loan not found') {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );
}

import { z } from 'zod';