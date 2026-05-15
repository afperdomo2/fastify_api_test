import { FastifyInstance } from "fastify";
import {
  sendCreated,
  sendError,
  sendNotFound,
  sendSuccess,
} from "../../common/utils/response";
import { booksService } from "./books.service";

interface BookParams {
  id: string;
}

interface CreateBookBody {
  title: string;
  author: string;
  isbn?: string;
}

interface UpdateBookBody {
  title?: string;
  author?: string;
  isbn?: string;
  status?: "AVAILABLE" | "BORROWED" | "MAINTENANCE";
}

interface QueryParams {
  page?: string;
  limit?: string;
}

export async function booksController(fastify: FastifyInstance): Promise<void> {
  // GET /api/books
  fastify.get<{ Querystring: QueryParams }>("/", async (request, reply) => {
    const page = parseInt(request.query.page || "1");
    const limit = parseInt(request.query.limit || "10");

    const result = await booksService.getAll(page, limit);
    return sendSuccess(reply, result);
  });

  // GET /api/books/:id
  fastify.get<{ Params: BookParams }>("/:id", async (request, reply) => {
    try {
      const book = await booksService.getById(request.params.id);
      return sendSuccess(reply, book);
    } catch (error) {
      return sendNotFound(reply, (error as Error).message);
    }
  });

  // POST /api/books
  fastify.post<{ Body: CreateBookBody }>("/", async (request, reply) => {
    try {
      const book = await booksService.create(request.body);
      return sendCreated(reply, book);
    } catch (error) {
      return sendError(reply, (error as Error).message, 400);
    }
  });

  // PUT /api/books/:id
  fastify.put<{ Params: BookParams; Body: UpdateBookBody }>(
    "/:id",
    async (request, reply) => {
      try {
        const book = await booksService.update(request.params.id, request.body);
        return sendSuccess(reply, book);
      } catch (error) {
        if ((error as Error).message === "Book not found") {
          return sendNotFound(reply, (error as Error).message);
        }
        return sendError(reply, (error as Error).message, 400);
      }
    },
  );

  // DELETE /api/books/:id
  fastify.delete<{ Params: BookParams }>("/:id", async (request, reply) => {
    try {
      await booksService.delete(request.params.id);
      return sendSuccess(reply, { message: "Book deleted successfully" });
    } catch (error) {
      if ((error as Error).message === "Book not found") {
        return sendNotFound(reply, (error as Error).message);
      }
      return sendError(reply, (error as Error).message, 400);
    }
  });
}
