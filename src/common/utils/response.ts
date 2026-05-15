import { FastifyReply } from 'fastify';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export function sendSuccess<T>(reply: FastifyReply, data: T, statusCode = 200): FastifyReply {
  return reply.code(statusCode).send({
    success: true,
    data,
  });
}

export function sendError(reply: FastifyReply, message: string, statusCode = 400): FastifyReply {
  return reply.code(statusCode).send({
    success: false,
    error: message,
  });
}

export function sendCreated<T>(reply: FastifyReply, data: T): FastifyReply {
  return sendSuccess(reply, data, 201);
}

export function sendNotFound(reply: FastifyReply, message = 'Resource not found'): FastifyReply {
  return sendError(reply, message, 404);
}

export function sendInternalError(reply: FastifyReply, message = 'Internal server error'): FastifyReply {
  return sendError(reply, message, 500);
}