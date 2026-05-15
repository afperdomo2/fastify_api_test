import { z } from 'zod';

export const CreateStudentSchema = z.object({
  name: z.string()
    .min(1, 'El nombre es requerido')
    .describe('Nombre completo del estudiante'),
  email: z.string()
    .email('Debe ser un correo electrónico válido')
    .describe('Correo electrónico del estudiante'),
  phone: z.string()
    .optional()
    .describe('Teléfono de contacto (opcional)'),
}).describe('DTO para crear un estudiante');

export type CreateStudentDTO = z.infer<typeof CreateStudentSchema>;

export const UpdateStudentSchema = z.object({
  name: z.string()
    .min(1, 'El nombre no puede estar vacío')
    .optional()
    .describe('Nombre completo del estudiante'),
  email: z.string()
    .email('Debe ser un correo electrónico válido')
    .optional()
    .describe('Correo electrónico del estudiante'),
  phone: z.string()
    .optional()
    .describe('Teléfono de contacto'),
})
  .describe('DTO para actualizar un estudiante');

export type UpdateStudentDTO = z.infer<typeof UpdateStudentSchema>;

export const StudentResponseSchema = z.object({
  id: z.string().describe('ID único del estudiante'),
  name: z.string().describe('Nombre completo'),
  email: z.string().describe('Correo electrónico'),
  phone: z.string().nullable().describe('Teléfono'),
  createdAt: z.string().datetime().describe('Fecha de creación'),
  updatedAt: z.string().datetime().describe('Última actualización'),
})
  .describe('Respuesta de estudiante');

export type StudentResponse = z.infer<typeof StudentResponseSchema>;

export const StudentListResponseSchema = z.object({
  data: z.array(StudentResponseSchema).describe('Lista de estudiantes'),
  total: z.number().describe('Total de registros'),
  page: z.number().describe('Página actual'),
  limit: z.number().describe('Límite por página'),
  totalPages: z.number().describe('Total de páginas'),
})
  .describe('Respuesta paginada de estudiantes');

export type StudentListResponse = z.infer<typeof StudentListResponseSchema>;

export const StudentParamsSchema = z.object({
  id: z.string().describe('ID del estudiante'),
})
  .describe('Parámetros de ruta para estudiante');

export type StudentParams = z.infer<typeof StudentParamsSchema>;

export const StudentQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).describe('Número de página'),
  limit: z.coerce.number().int().min(1).max(100).default(10).describe('Cantidad por página'),
})
  .describe('Parámetros de query para listar estudiantes');

export type StudentQuery = z.infer<typeof StudentQuerySchema>;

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