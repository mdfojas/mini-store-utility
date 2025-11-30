import { ApiError } from './api-error';
import { ErrorCode } from '../types';

export class NotFoundError extends ApiError {
  constructor(message: string = 'Resource not found', meta?: Record<string, unknown>) {
    super(message, ErrorCode.NotFoundError, 404, meta);
  }
}
