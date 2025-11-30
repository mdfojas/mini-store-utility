import { ApiError } from './api-error';
import { ErrorCode } from '../types';

export class ConflictError extends ApiError {
  constructor(message: string = 'Resource already exists', meta?: Record<string, unknown>) {
    super(message, ErrorCode.ConflictError, 409, meta);
  }
}
