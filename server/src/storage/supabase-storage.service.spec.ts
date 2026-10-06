import {
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { SupabaseStorageService } from './supabase-storage.service';

const okResponse = (body: unknown = {}) =>
  ({ ok: true, status: 200, json: () => Promise.resolve(body) }) as Response;
const errorResponse = (status: number, text = 'boom') =>
  ({ ok: false, status, text: () => Promise.resolve(text) }) as Response;

describe('SupabaseStorageService', () => {
  const env = { ...process.env };
  const fetchMock = jest.fn();
  let service: SupabaseStorageService;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.SUPABASE_URL = 'https://project.supabase.co/';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-key';
    global.fetch = fetchMock;
    service = new SupabaseStorageService();
    // Keep expected failures out of the test output.
    jest.spyOn(service['logger'], 'error').mockImplementation(() => undefined);
    jest.spyOn(service['logger'], 'warn').mockImplementation(() => undefined);
  });

  afterAll(() => {
    process.env = env;
  });

  describe('upload', () => {
    it('POSTs the bytes to the bucket path with the service key, never overwriting', async () => {
      fetchMock.mockResolvedValue(okResponse());

      await service.upload(
        'employee_details',
        'emp-1/my file.pdf',
        Buffer.from('pdf'),
        'application/pdf',
      );

      const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      // Trailing slash on SUPABASE_URL is trimmed; path segments are encoded.
      expect(url).toBe(
        'https://project.supabase.co/storage/v1/object/employee_details/emp-1/my%20file.pdf',
      );
      expect(init.method).toBe('POST');
      expect(init.headers).toMatchObject({
        Authorization: 'Bearer service-key',
        apikey: 'service-key',
        'Content-Type': 'application/pdf',
        'x-upsert': 'false',
      });
    });

    it('turns a storage error into a generic 500', async () => {
      fetchMock.mockResolvedValue(errorResponse(400, 'Bucket not found'));

      await expect(
        service.upload('missing', 'a.pdf', Buffer.from('x'), 'application/pdf'),
      ).rejects.toBeInstanceOf(InternalServerErrorException);
    });

    it('refuses with 503 when storage is not configured', async () => {
      delete process.env.SUPABASE_SERVICE_ROLE_KEY;

      await expect(
        service.upload('b', 'a.pdf', Buffer.from('x'), 'application/pdf'),
      ).rejects.toBeInstanceOf(ServiceUnavailableException);
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  describe('createSignedUrl', () => {
    it('returns an absolute URL for the requested lifetime', async () => {
      fetchMock.mockResolvedValue(
        okResponse({
          signedURL: '/object/sign/employee_details/emp-1/a.pdf?token=t',
        }),
      );

      const url = await service.createSignedUrl(
        'employee_details',
        'emp-1/a.pdf',
        120,
      );

      expect(url).toBe(
        'https://project.supabase.co/storage/v1/object/sign/employee_details/emp-1/a.pdf?token=t',
      );
      const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(JSON.parse(init.body as string)).toEqual({ expiresIn: 120 });
    });

    it('turns a signing error into a generic 500', async () => {
      fetchMock.mockResolvedValue(errorResponse(404));

      await expect(
        service.createSignedUrl('b', 'gone.pdf'),
      ).rejects.toBeInstanceOf(InternalServerErrorException);
    });
  });

  describe('remove', () => {
    it('deletes the given paths in one request', async () => {
      fetchMock.mockResolvedValue(okResponse());

      await service.remove('employee_details', ['a.pdf', 'b.pdf']);

      const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(url).toBe(
        'https://project.supabase.co/storage/v1/object/employee_details',
      );
      expect(init.method).toBe('DELETE');
      expect(JSON.parse(init.body as string)).toEqual({
        prefixes: ['a.pdf', 'b.pdf'],
      });
    });

    it('is best-effort: failures are logged, not thrown', async () => {
      fetchMock.mockRejectedValue(new Error('network down'));

      await expect(service.remove('b', ['a.pdf'])).resolves.toBeUndefined();
    });

    it('does nothing for an empty list', async () => {
      await service.remove('b', []);
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });
});
