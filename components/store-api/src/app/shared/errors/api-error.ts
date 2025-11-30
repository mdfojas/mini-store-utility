import { ErrorCode, type ErrorData } from '../types';

export class ApiError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly meta?: Record<string, unknown>;

  constructor(
    message: string,
    code: ErrorCode = ErrorCode.ApiError,
    statusCode: number = 500,
    meta?: Record<string, unknown>
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.meta = meta;
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON(): ErrorData {
    return {
      code: this.code,
      message: this.message,
      meta: this.meta,
    };
  }
}
