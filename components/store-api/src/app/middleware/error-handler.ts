import type { Request, Response, NextFunction } from 'express';
import { ApiError } from '#app/shared/errors';
import { ErrorCode } from '#app/shared/types';
import { logger } from '#app/shared/logger';

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error('Error occurred:', error);

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      error: error.toJSON(),
    });
  }

  res.status(500).json({
    error: {
      code: ErrorCode.ServerError,
      message: 'An unexpected error occurred',
    },
  });
}
