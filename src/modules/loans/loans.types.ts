import { z } from 'zod';

export const CreateLoanSchema = z.object({
  bookId: z.string()
    .uuid('Debe ser un ID de libro válido')
    .describe('ID del libro a prestar'),
  studentId: z.string()
    .uuid('Debe ser un ID de estudiante válido')
    .describe('ID del estudiante que toma el préstamo'),
  dueDate: z.string()
    .datetime('Debe ser una fecha válida')
    .describe('Fecha de vencimiento del préstamo'),
}).describe('DTO para crear un préstamo');

export type CreateLoanDTO = z.infer<typeof CreateLoanSchema>;

export const ReturnLoanSchema = z.object({
  returnedAt: z.string()
    .datetime('Debe ser una fecha válida')
    .optional()
    .describe('Fecha de devolución (opcional, por defecto es ahora)'),
})
  .describe('DTO para devolver un préstamo');

export type ReturnLoanDTO = z.infer<typeof ReturnLoanSchema>;

export const LoanResponseSchema = z.object({
  id: z.string().describe('ID único del préstamo'),
  bookId: z.string().describe('ID del libro'),
  studentId: z.string().describe('ID del estudiante'),
  borrowedAt: z.string().datetime().describe('Fecha de préstamo'),
  dueDate: z.string().datetime().describe('Fecha de vencimiento'),
  returnedAt: z.string().datetime().nullable().describe('Fecha de devolución'),
  status: z.enum(['ACTIVE', 'RETURNED', 'OVERDUE']).describe('Estado del préstamo'),
  book: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    isbn: z.string().nullable(),
    status: z.enum(['AVAILABLE', 'BORROWED', 'MAINTENANCE']),
  }).describe('Información del libro'),
  student: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    phone: z.string().nullable(),
  }).describe('Información del estudiante'),
})
  .describe('Respuesta de préstamo');

export type LoanResponse = z.infer<typeof LoanResponseSchema>;

export const LoanListResponseSchema = z.object({
  data: z.array(LoanResponseSchema).describe('Lista de préstamos'),
  total: z.number().describe('Total de registros'),
  page: z.number().describe('Página actual'),
  limit: z.number().describe('Límite por página'),
  totalPages: z.number().describe('Total de páginas'),
})
  .describe('Respuesta paginada de préstamos');

export type LoanListResponse = z.infer<typeof LoanListResponseSchema>;

export const LoanStatsSchema = z.object({
  total: z.number().describe('Total de préstamos'),
  active: z.number().describe('Préstamos activos'),
  overdue: z.number().describe('Préstamos vencidos'),
})
  .describe('Estadísticas de préstamos');

export type LoanStats = z.infer<typeof LoanStatsSchema>;

export const LoanParamsSchema = z.object({
  id: z.string().describe('ID del préstamo'),
})
  .describe('Parámetros de ruta para préstamo');

export type LoanParams = z.infer<typeof LoanParamsSchema>;

export const LoanQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).describe('Número de página'),
  limit: z.coerce.number().int().min(1).max(100).default(10).describe('Cantidad por página'),
})
  .describe('Parámetros de query para listar préstamos');

export type LoanQuery = z.infer<typeof LoanQuerySchema>;

export const ErrorSchema = z.object({
  success: z.boolean(),
  error: z.string().describe('Mensaje de error'),
})
  .describe('Respuesta de error');