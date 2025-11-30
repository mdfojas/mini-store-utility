import { ApiError } from './api-error';
import { ErrorCode } from '../types';

export class UnauthorizedError extends ApiError {
  constructor(message: string = 'Unauthorized', meta?: Record<string, unknown>) {
    super(message, ErrorCode.UnauthorizedError, 401, meta);
  }
}
