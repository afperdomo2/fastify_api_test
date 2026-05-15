import { FastifyInstance } from 'fastify';
import { sendCreated, sendError, sendNotFound, sendSuccess } from '../../common/utils/response';
import { booksService } from './books.service';
import {
  BookListResponseSchema,
  BookParamsSchema,
  BookQuerySchema,
  BookResponseSchema,
  CreateBookSchema,
  ErrorSchema,
  SuccessMessageSchema,
  UpdateBookSchema,
} from './books.types';

export async function booksController(fastify: FastifyInstance): Promise<void> {
  // GET /api/books - Listar todos los libros
  fastify.get<{ Querystring: typeof BookQuerySchema }>(
    '/',
    {
      schema: {
        tags: ['Books'],
        summary: 'Listar libros',
        description: 'Retorna una lista paginada de todos los libros del sistema',
        querystring: BookQuerySchema,
        response: {
          200: BookListResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      const { page, limit } = request.query as any;
      const result = await booksService.getAll(page, limit);
      return sendSuccess(reply, result);
    }
  );

  // GET /api/books/:id - Obtener un libro por ID
  fastify.get<{ Params: typeof BookParamsSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Books'],
        summary: 'Obtener un libro',
        description: 'Retorna los detalles de un libro específico por su ID',
        params: BookParamsSchema,
        response: {
          200: BookResponseSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const book = await booksService.getById((request.params as any).id);
        return sendSuccess(reply, book);
      } catch (error) {
        return sendNotFound(reply, (error as Error).message);
      }
    }
  );

  // POST /api/books - Crear un nuevo libro
  fastify.post<{ Body: typeof CreateBookSchema }>(
    '/',
    {
      schema: {
        tags: ['Books'],
        summary: 'Crear libro',
        description: 'Crea un nuevo libro en el sistema',
        body: CreateBookSchema,
        response: {
          201: BookResponseSchema,
          400: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const book = await booksService.create(request.body as any);
        return sendCreated(reply, book);
      } catch (error) {
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );

  // PUT /api/books/:id - Actualizar un libro
  fastify.put<{ Params: typeof BookParamsSchema; Body: typeof UpdateBookSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Books'],
        summary: 'Actualizar libro',
        description: 'Actualiza los datos de un libro existente',
        params: BookParamsSchema,
        body: UpdateBookSchema,
        response: {
          200: BookResponseSchema,
          400: ErrorSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const book = await booksService.update((request.params as any).id, request.body as any);
        return sendSuccess(reply, book);
      } catch (error) {
        if ((error as Error).message === 'Book not found') {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );

  // DELETE /api/books/:id - Eliminar un libro
  fastify.delete<{ Params: typeof BookParamsSchema }>(
    '/:id',
    {
      schema: {
        tags: ['Books'],
        summary: 'Eliminar libro',
        description: 'Elimina un libro del sistema (no es posible eliminar si está prestado)',
        params: BookParamsSchema,
        response: {
          200: SuccessMessageSchema,
          400: ErrorSchema,
          404: ErrorSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        await booksService.delete((request.params as any).id);
        return sendSuccess(reply, { message: 'Book deleted successfully' });
      } catch (error) {
        if ((error as Error).message === 'Book not found') {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    }
  );
}