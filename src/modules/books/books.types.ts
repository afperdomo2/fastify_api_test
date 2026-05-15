import { z } from 'zod';

export const CreateBookSchema = z.object({
  title: z.string()
    .min(1, 'El título es requerido')
    .describe('Título del libro'),
  author: z.string()
    .min(1, 'El autor es requerido')
    .describe('Autor del libro'),
  isbn: z.string()
    .optional()
    .describe('ISBN del libro (opcional)'),
}).describe('DTO para crear un libro');

export type CreateBookDTO = z.infer<typeof CreateBookSchema>;

export const UpdateBookSchema = z.object({
  title: z.string()
    .min(1, 'El título no puede estar vacío')
    .optional()
    .describe('Título del libro'),
  author: z.string()
    .min(1, 'El autor no puede estar vacío')
    .optional()
    .describe('Autor del libro'),
  isbn: z.string()
    .optional()
    .describe('ISBN del libro'),
  status: z.enum(['AVAILABLE', 'BORROWED', 'MAINTENANCE'])
    .optional()
    .describe('Estado del libro'),
})
  .describe('DTO para actualizar un libro');

export type UpdateBookDTO = z.infer<typeof UpdateBookSchema>;

export const BookResponseSchema = z.object({
  id: z.string().describe('ID único del libro'),
  title: z.string().describe('Título del libro'),
  author: z.string().describe('Autor del libro'),
  isbn: z.string().nullable().describe('ISBN del libro'),
  status: z.enum(['AVAILABLE', 'BORROWED', 'MAINTENANCE']).describe('Estado del libro'),
  createdAt: z.string().datetime().describe('Fecha de creación'),
  updatedAt: z.string().datetime().describe('Última actualización'),
})
  .describe('Respuesta de libro');

export type BookResponse = z.infer<typeof BookResponseSchema>;

export const BookListResponseSchema = z.object({
  data: z.array(BookResponseSchema).describe('Lista de libros'),
  total: z.number().describe('Total de registros'),
  page: z.number().describe('Página actual'),
  limit: z.number().describe('Límite por página'),
  totalPages: z.number().describe('Total de páginas'),
})
  .describe('Respuesta paginada de libros');

export type BookListResponse = z.infer<typeof BookListResponseSchema>;

export const BookParamsSchema = z.object({
  id: z.string().describe('ID del libro'),
})
  .describe('Parámetros de ruta para libro');

export type BookParams = z.infer<typeof BookParamsSchema>;

export const BookQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).describe('Número de página'),
  limit: z.coerce.number().int().min(1).max(100).default(10).describe('Cantidad por página'),
})
  .describe('Parámetros de query para listar libros');

export type BookQuery = z.infer<typeof BookQuerySchema>;

export const ErrorSchema = z.object({
  success: z.boolean(),
  error: z.string().describe('Mensaje de error'),
})
  .describe('Respuesta de error');

export const SuccessMessageSchema = z.object({
  success: z.boolean(),
  data: z.object({
    message: z.string().describe('Mensaje de éxito'),
  }).describe('Datos de respuesta'),
})
  .describe('Respuesta de éxito con mensaje');