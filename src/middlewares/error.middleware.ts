import type { Request, Response, NextFunction } from 'express';
import { HttpError } from '../errors/http.error.js';

interface JsonParseError extends Error {
  status?: number;
  type?: string;
}

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const parseError = err as JsonParseError;

  if (parseError.type === 'entity.parse.failed') {
    res.status(400).json({
      error: 'Invalid JSON body',
    });
    return;
  }

  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      error: err.message,
    });
    return;
  }

  res.status(500).json({
    error: 'Internal server error',
  });
};
