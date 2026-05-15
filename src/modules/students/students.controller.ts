import { FastifyInstance } from 'fastify';
import { studentsService } from './students.service';
import { sendSuccess, sendError, sendNotFound, sendCreated } from '../../common/utils/response';
import {
  CreateStudentSchema,
  ErrorSchema,
  StudentListResponseSchema,
  StudentParamsSchema,
  StudentQuerySchema,
  StudentResponseSchema,
  SuccessMessageSchema,
  UpdateStudentSchema,
} from './students.types';

export async function studentsController(fastify: FastifyInstance): Promise<void> {
  // GET /api/students - Listar todos los estudiantes
  fastify.get<{ Querystring: typeof StudentQuerySchema }>(
    '/',
    {
      schema: {
        tags: ['Students'],
        summary: 'Listar estudiantes',
        description: 'Retorna una lista paginada de todos los estudiantes del sistema',
        querystring: StudentQuerySchema,
        response: {
          200: StudentListResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      const { page, limit } = request.query as any;
      const result = await studentsService.getAll(page, limit);
      return sendSuccess(reply, result);
    }
  );

  // GET /api/students/:id - Obtener un estudiante por ID
  fastify.get<{ Params: typeof StudentParamsSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Students'],
        summary: 'Obtener un estudiante',
        description: 'Retorna los detalles de un estudiante específico por su ID',
        params: StudentParamsSchema,
        response: {
          200: StudentResponseSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const student = await studentsService.getById((request.params as any).id);
        return sendSuccess(reply, student);
      } catch (error) {
        return sendNotFound(reply, (error as Error).message);
      }
    }
  );

  // POST /api/students - Crear un nuevo estudiante
  fastify.post<{ Body: typeof CreateStudentSchema }>(
    '/',
    {
      schema: {
        tags: ['Students'],
        summary: 'Crear estudiante',
        description: 'Crea un nuevo estudiante en el sistema',
        body: CreateStudentSchema,
        response: {
          201: StudentResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const student = await studentsService.create(request.body as any);
        return sendCreated(reply, student);
      } catch (error) {
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );

  // PUT /api/students/:id - Actualizar un estudiante
  fastify.put<{ Params: typeof StudentParamsSchema; Body: typeof UpdateStudentSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Students'],
        summary: 'Actualizar estudiante',
        description: 'Actualiza los datos de un estudiante existente',
        params: StudentParamsSchema,
        body: UpdateStudentSchema,
        response: {
          200: StudentResponseSchema,
          400: ErrorSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const student = await studentsService.update((request.params as any).id, request.body as any);
        return sendSuccess(reply, student);
      } catch (error) {
        if ((error as Error).message === 'Student not found') {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );

  // DELETE /api/students/:id - Eliminar un estudiante
  fastify.delete<{ Params: typeof StudentParamsSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Students'],
        summary: 'Eliminar estudiante',
        description: 'Elimina un estudiante del sistema (no es posible eliminar si tiene préstamos activos)',
        params: StudentParamsSchema,
        response: {
          200: SuccessMessageSchema,
          400: ErrorSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        await studentsService.delete((request.params as any).id);
        return sendSuccess(reply, { message: 'Student deleted successfully' });
      } catch (error) {
        if ((error as Error).message === 'Student not found') {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );
}