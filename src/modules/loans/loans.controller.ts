import { FastifyInstance } from 'fastify';
import { loansService } from './loans.service';
import { sendSuccess, sendError, sendNotFound, sendCreated } from '../../common/utils/response';

interface LoanParams {
  id: string;
}

interface StudentParams {
  studentId: string;
}

interface BookParams {
  bookId: string;
}

interface CreateLoanBody {
  bookId: string;
  studentId: string;
  dueDate: string;
}

interface ReturnLoanBody {
  returnedAt?: string;
}

interface QueryParams {
  page?: string;
  limit?: string;
}

export async function loansController(fastify: FastifyInstance): Promise<void> {
  // GET /api/loans
  fastify.get<{ Querystring: QueryParams }>('/', async (request, reply) => {
    const page = parseInt(request.query.page || '1');
    const limit = parseInt(request.query.limit || '10');

    const result = await loansService.getAll(page, limit);
    return sendSuccess(reply, result);
  });

  // GET /api/loans/stats
  fastify.get('/stats', async (_request, reply) => {
    const stats = await loansService.getStats();
    return sendSuccess(reply, stats);
  });

  // GET /api/loans/overdue
  fastify.get('/overdue', async (_request, reply) => {
    const overdue = await loansService.getOverdueLoans();
    return sendSuccess(reply, overdue);
  });

  // GET /api/loans/active
  fastify.get('/active', async (_request, reply) => {
    const active = await loansService.getActiveLoans();
    return sendSuccess(reply, active);
  });

  // GET /api/loans/:id
  fastify.get<{ Params: LoanParams }>('/:id', async (request, reply) => {
    try {
      const loan = await loansService.getById(request.params.id);
      return sendSuccess(reply, loan);
    } catch (error) {
      return sendNotFound(reply, (error as Error).message);
    }
  });

  // GET /api/loans/student/:studentId
  fastify.get<{ Params: StudentParams }>('/student/:studentId', async (request, reply) => {
    const loans = await loansService.getByStudent(request.params.studentId);
    return sendSuccess(reply, loans);
  });

  // GET /api/loans/book/:bookId
  fastify.get<{ Params: BookParams }>('/book/:bookId', async (request, reply) => {
    const loans = await loansService.getByBook(request.params.bookId);
    return sendSuccess(reply, loans);
  });

  // POST /api/loans
  fastify.post<{ Body: CreateLoanBody }>('/', async (request, reply) => {
    try {
      const loan = await loansService.create(request.body);
      return sendCreated(reply, loan);
    } catch (error) {
      return sendError(reply, (error as Error).message, 400);
    }
  });

  // POST /api/loans/:id/return
  fastify.post<{ Params: LoanParams; Body: ReturnLoanBody }>('/:id/return', async (request, reply) => {
    try {
      const loan = await loansService.returnBook(request.params.id, request.body);
      return sendSuccess(reply, loan);
    } catch (error) {
      if ((error as Error).message === 'Loan not found') {
        return sendNotFound(reply, (error as Error).message);
      }
      return sendError(reply, (error as Error).message, 400);
    }
  });
}