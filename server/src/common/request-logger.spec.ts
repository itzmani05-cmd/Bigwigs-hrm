import { EventEmitter } from 'node:events';
import type { NextFunction, Request, Response } from 'express';
import { requestLogger } from './request-logger';

const make = (incoming?: string) => {
  const res = Object.assign(new EventEmitter(), {
    statusCode: 200,
    headers: {} as Record<string, string>,
    setHeader(name: string, value: string) {
      this.headers[name] = value;
    },
  });
  const req = {
    method: 'GET',
    originalUrl: '/api/v1/ping?x=1',
    headers: incoming ? { 'x-request-id': incoming } : {},
  };
  const next = jest.fn();
  requestLogger(
    req as unknown as Request,
    res as unknown as Response,
    next as NextFunction,
  );
  return { req, res, next };
};

describe('requestLogger', () => {
  it('creates a request id and returns it in the response header', () => {
    const { req, res, next } = make();
    expect(next).toHaveBeenCalled();
    expect(res.headers['X-Request-Id']).toBe(req.headers['x-request-id']);
    expect(res.headers['X-Request-Id']).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('keeps a sane incoming id and replaces a malformed one', () => {
    expect(make('abc-12345678').res.headers['X-Request-Id']).toBe(
      'abc-12345678',
    );
    expect(make('bad id with spaces!').res.headers['X-Request-Id']).toMatch(
      /^[0-9a-f-]{36}$/,
    );
  });
});
