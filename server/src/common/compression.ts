import compression from 'compression';
import type { Request, Response } from 'express';

/**
 * Gzip/deflate API responses. Bodies under 1 KB are left alone (they cost
 * more CPU than they save), and server-sent events — the live chat stream —
 * are never compressed, because compression buffers output and would hold
 * messages back.
 */
export const apiCompression = () =>
  compression({
    threshold: 1024,
    filter: (req: Request, res: Response) =>
      !req.headers.accept?.includes('text/event-stream') &&
      !String(res.getHeader('Content-Type') ?? '').includes(
        'text/event-stream',
      ) &&
      compression.filter(req, res),
  });
