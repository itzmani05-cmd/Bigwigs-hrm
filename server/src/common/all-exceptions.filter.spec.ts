import {
  ArgumentsHost,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import * as Sentry from '@sentry/nestjs';
import { AllExceptionsFilter, ErrorBody } from './all-exceptions.filter';

jest.mock('@sentry/nestjs', () => ({ captureException: jest.fn() }));

const prismaError = (code: string, meta?: Record<string, unknown>) =>
  new Prisma.PrismaClientKnownRequestError('boom', {
    code,
    clientVersion: 'test',
    meta,
  });

const run = (exception: unknown, user?: { id: string }) => {
  let status = 0;
  let body: ErrorBody | undefined;
  const response = {
    headersSent: false,
    status(code: number) {
      status = code;
      return this;
    },
    json(payload: ErrorBody) {
      body = payload;
    },
  };
  const request = {
    method: 'GET',
    originalUrl: '/api/v1/teams/abc?x=1',
    headers: { 'x-request-id': 'req-12345678' },
    user,
  };
  const host = {
    switchToHttp: () => ({
      getRequest: () => request,
      getResponse: () => response,
    }),
  } as unknown as ArgumentsHost;
  new AllExceptionsFilter().catch(exception, host);
  return { status, body: body as ErrorBody };
};

describe('AllExceptionsFilter', () => {
  it('keeps the status and message of HTTP exceptions and adds context', () => {
    const { status, body } = run(new NotFoundException('Team not found'));
    expect(status).toBe(404);
    expect(body).toMatchObject({
      statusCode: 404,
      error: 'Not Found',
      message: 'Team not found',
      path: '/api/v1/teams/abc',
      requestId: 'req-12345678',
    });
    expect(typeof body.timestamp).toBe('string');
  });

  it('keeps validation messages as a list', () => {
    const { status, body } = run(
      new BadRequestException(['name must not be empty', 'code is required']),
    );
    expect(status).toBe(400);
    expect(body.message).toEqual([
      'name must not be empty',
      'code is required',
    ]);
  });

  it('keeps custom conflict messages', () => {
    const { status, body } = run(new ConflictException('Code already used'));
    expect(status).toBe(409);
    expect(body.message).toBe('Code already used');
  });

  it.each([
    [
      'P2002',
      409,
      { target: ['code'] },
      'A record with this code already exists.',
    ],
    ['P2025', 404, undefined, 'The requested record was not found.'],
    [
      'P2003',
      409,
      undefined,
      'This record is linked to other data, so the change cannot be completed.',
    ],
    [
      'P2023',
      400,
      undefined,
      'One of the identifiers in the request is not valid.',
    ],
  ])('turns Prisma %s into %i', (code, expected, meta, message) => {
    const { status, body } = run(prismaError(code, meta));
    expect(status).toBe(expected);
    expect(body.message).toBe(message);
  });

  it('hides the details of unexpected errors', () => {
    const { status, body } = run(new Error('relation "x" does not exist'));
    expect(status).toBe(500);
    expect(body.message).not.toContain('relation');
    expect(body.error).toBe('Internal Server Error');
  });

  it('treats an unmapped Prisma code as a 500', () => {
    expect(run(prismaError('P9999')).status).toBe(500);
  });

  describe('Sentry reporting', () => {
    const capture = Sentry.captureException as jest.Mock;
    beforeEach(() => capture.mockClear());

    it.each([
      new BadRequestException('bad'),
      new NotFoundException('nope'),
      new ConflictException('dup'),
      prismaError('P2002'),
    ])('does not report expected client errors (%#)', (ex) => {
      run(ex);
      expect(capture).not.toHaveBeenCalled();
    });

    it('reports unexpected errors once, with only the user id', () => {
      const err = new Error('db exploded');
      const { status, body } = run(err, { id: 'u1' });
      expect(status).toBe(500);
      expect(JSON.stringify(body)).not.toContain('db exploded');
      expect(capture).toHaveBeenCalledTimes(1);
      expect(capture).toHaveBeenCalledWith(
        err,
        expect.objectContaining({
          user: { id: 'u1' },
          tags: expect.objectContaining({ requestId: 'req-12345678' }),
        }),
      );
    });

    it('still responds when Sentry throws', () => {
      capture.mockImplementationOnce(() => {
        throw new Error('sentry down');
      });
      expect(run(new Error('x')).status).toBe(500);
    });
  });
});
