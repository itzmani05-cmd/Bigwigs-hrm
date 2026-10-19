import express from 'express';
import request from 'supertest';
import { apiCompression } from './compression';

describe('apiCompression', () => {
  const rows = Array.from({ length: 200 }, (_, index) => ({
    id: `employee-${index}`,
    firstName: 'Priya',
    lastName: 'Raman',
    department: 'Engineering',
    status: 'ACTIVE',
  }));

  const app = express();
  app.use(apiCompression());
  app.get('/employees', (_req, res) => {
    res.json(rows);
  });
  app.get('/tiny', (_req, res) => {
    res.json({ ok: true });
  });
  app.get('/events', (_req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.write(`data: ${JSON.stringify(rows)}\n\n`);
    res.end();
  });

  it('gzips large JSON responses when the client accepts it', async () => {
    const res = await request(app)
      .get('/employees')
      .set('Accept-Encoding', 'gzip');
    expect(res.headers['content-encoding']).toBe('gzip');
    expect(res.body).toHaveLength(200);
  });

  it('leaves small responses uncompressed', async () => {
    const res = await request(app).get('/tiny').set('Accept-Encoding', 'gzip');
    expect(res.headers['content-encoding']).toBeUndefined();
  });

  it('never compresses the server-sent event stream', async () => {
    const res = await request(app)
      .get('/events')
      .set('Accept', 'text/event-stream')
      .set('Accept-Encoding', 'gzip');
    expect(res.headers['content-encoding']).toBeUndefined();
  });
});
