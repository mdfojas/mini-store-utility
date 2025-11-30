import { ApiError } from './api-error';
import { ErrorCode } from '../types';

export class ValidationError extends ApiError {
  constructor(message: string = 'Validation failed', meta?: Record<string, unknown>) {
    super(message, ErrorCode.ValidationError, 400, meta);
  }
}
