import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import * as Sentry from '@sentry/nestjs';
import type { Request, Response } from 'express';
import { Prisma } from '../../generated/prisma/client';
import { REQUEST_ID_HEADER } from './request-logger';

export interface ErrorBody {
  statusCode: number;
  error: string;
  /** A sentence, or a list of sentences for validation errors. */
  message: string | string[];
  path: string;
  timestamp: string;
  requestId?: string;
}

interface Resolved {
  status: number;
  message: string | string[];
  error?: string;
}

const STATUS_NAMES: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  409: 'Conflict',
  413: 'Payload Too Large',
  415: 'Unsupported Media Type',
  422: 'Unprocessable Entity',
  429: 'Too Many Requests',
  500: 'Internal Server Error',
  502: 'Bad Gateway',
  503: 'Service Unavailable',
};

const GENERIC_500 = 'Something went wrong on our side. Please try again.';

/** Readable messages for database errors no service handled itself. */
const resolvePrismaError = (
  error: Prisma.PrismaClientKnownRequestError,
): Resolved | null => {
  switch (error.code) {
    case 'P2002': {
      const target = error.meta?.target;
      const fields = Array.isArray(target) ? target.join(', ') : undefined;
      return {
        status: HttpStatus.CONFLICT,
        message: fields
          ? `A record with this ${fields} already exists.`
          : 'A record with the same details already exists.',
      };
    }
    case 'P2025':
      return {
        status: HttpStatus.NOT_FOUND,
        message: 'The requested record was not found.',
      };
    case 'P2003':
    case 'P2014':
      return {
        status: HttpStatus.CONFLICT,
        message:
          'This record is linked to other data, so the change cannot be completed.',
      };
    case 'P2000':
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'One of the values is too long.',
      };
    case 'P2023':
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'One of the identifiers in the request is not valid.',
      };
    default:
      return null;
  }
};

/**
 * The one place errors leave the API: every response has the same shape
 * (statusCode, error, message, path, timestamp, requestId), database errors
 * become 404/409/400 instead of 500, and unexpected failures are logged with
 * their stack and sent to Sentry without leaking internals to the client.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Exception');

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const requestId = request.headers?.[REQUEST_ID_HEADER] as
      string | undefined;

    const resolved = this.resolve(exception);

    if (resolved.status >= 500) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(
        `${request.method} ${request.originalUrl} -> ${resolved.status} [${requestId ?? '-'}] ${
          exception instanceof Error ? exception.message : String(exception)
        }`,
        stack,
      );
      this.report(exception, request, requestId);
    }

    if (response.headersSent) return;

    const body: ErrorBody = {
      statusCode: resolved.status,
      error: resolved.error ?? STATUS_NAMES[resolved.status] ?? 'Error',
      message: resolved.message,
      path: request.originalUrl?.split('?')[0] ?? '',
      timestamp: new Date().toISOString(),
      requestId,
    };
    response.status(resolved.status).json(body);
  }

  /** Fire-and-forget: reporting never delays the response or throws. */
  private report(
    exception: unknown,
    request: Request,
    requestId: string | undefined,
  ): void {
    try {
      const user = (request as Request & { user?: { id?: string } }).user;
      Sentry.captureException(exception, {
        tags: { requestId, route: request.route?.path as string | undefined },
        user: user?.id ? { id: user.id } : undefined,
      });
    } catch {
      // Ignore: Sentry problems must not affect the API.
    }
  }

  private resolve(exception: unknown): Resolved {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const payload = exception.getResponse();
      if (typeof payload === 'string') return { status, message: payload };
      const { message, error } = payload as {
        message?: string | string[];
        error?: string;
      };
      return { status, message: message ?? exception.message, error };
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      const mapped = resolvePrismaError(exception);
      if (mapped) return mapped;
    }

    return { status: HttpStatus.INTERNAL_SERVER_ERROR, message: GENERIC_500 };
  }
}
