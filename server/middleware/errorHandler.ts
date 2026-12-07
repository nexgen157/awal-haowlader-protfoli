import type { NextFunction, Request, Response } from 'express';
import { serverConfig } from '../config/env.js';

export class HttpError extends Error {
  statusCode: number;
  details?: Record<string, string>;

  constructor(statusCode: number, message: string, details?: Record<string, string>) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function notFoundApiHandler(_req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    message: 'Requested API endpoint does not exist.',
  });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
    return;
  }

  console.error('[Server Error]', err);
  res.status(500).json({
    success: false,
    message:
      serverConfig.nodeEnv === 'production'
        ? 'An unexpected server error occurred. Please try again later.'
        : err.message || 'Internal server error.',
  });
}
