// Shared types and interfaces

export enum ErrorCode {
  ApiError = 'ApiError',
  NotFoundError = 'NotFoundError',
  ConflictError = 'ConflictError',
  UnauthorizedError = 'UnauthorizedError',
  ValidationError = 'ValidationError',
  ServerError = 'ServerError',
}

export interface ErrorData {
  code: string;
  message?: string;
  meta?: Record<string, unknown>;
}

export * from './types/item';
