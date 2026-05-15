import { FastifyInstance } from 'fastify';
import { studentsService } from './students.service';
import { sendSuccess, sendError, sendNotFound, sendCreated } from '../../common/utils/response';

interface StudentParams {
  id: string;
}

interface CreateStudentBody {
  name: string;
  email: string;
  phone?: string;
}

interface UpdateStudentBody {
  name?: string;
  email?: string;
  phone?: string;
}

interface QueryParams {
  page?: string;
  limit?: string;
}

export async function studentsController(fastify: FastifyInstance): Promise<void> {
  // GET /api/students
  fastify.get<{ Querystring: QueryParams }>('/', async (request, reply) => {
    const page = parseInt(request.query.page || '1');
    const limit = parseInt(request.query.limit || '10');

    const result = await studentsService.getAll(page, limit);
    return sendSuccess(reply, result);
  });

  // GET /api/students/:id
  fastify.get<{ Params: StudentParams }>('/:id', async (request, reply) => {
    try {
      const student = await studentsService.getById(request.params.id);
      return sendSuccess(reply, student);
    } catch (error) {
      return sendNotFound(reply, (error as Error).message);
    }
  });

  // POST /api/students
  fastify.post<{ Body: CreateStudentBody }>('/', async (request, reply) => {
    try {
      const student = await studentsService.create(request.body);
      return sendCreated(reply, student);
    } catch (error) {
      return sendError(reply, (error as Error).message, 400);
    }
  });

  // PUT /api/students/:id
  fastify.put<{ Params: StudentParams; Body: UpdateStudentBody }>('/:id', async (request, reply) => {
    try {
      const student = await studentsService.update(request.params.id, request.body);
      return sendSuccess(reply, student);
    } catch (error) {
      if ((error as Error).message === 'Student not found') {
        return sendNotFound(reply, (error as Error).message);
      }
      return sendError(reply, (error as Error).message, 400);
    }
  });

  // DELETE /api/students/:id
  fastify.delete<{ Params: StudentParams }>('/:id', async (request, reply) => {
    try {
      await studentsService.delete(request.params.id);
      return sendSuccess(reply, { message: 'Student deleted successfully' });
    } catch (error) {
      if ((error as Error).message === 'Student not found') {
        return sendNotFound(reply, (error as Error).message);
      }
      return sendError(reply, (error as Error).message, 400);
    }
  });
}