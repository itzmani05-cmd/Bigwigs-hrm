import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AuditService } from '../audit/audit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  MAX_DOCUMENT_SIZE_BYTES,
  MAX_PHOTO_SIZE_BYTES,
} from '../employees/documents.storage';
import { EmployeePhotoController } from '../employees/employee-photo.controller';
import { EmployeePhotoService } from '../employees/employee-photo.service';
import { MAX_ATTACHMENT_SIZE_BYTES } from '../tasks/task-attachments.storage';
import { MAX_UPLOAD_SIZE_BYTES } from './upload-limits';

describe('upload size limit', () => {
  it('is 1 MB for documents, photos, task attachments and asset documents', () => {
    expect(MAX_UPLOAD_SIZE_BYTES).toBe(1024 * 1024);
    expect(MAX_DOCUMENT_SIZE_BYTES).toBe(MAX_UPLOAD_SIZE_BYTES);
    expect(MAX_PHOTO_SIZE_BYTES).toBe(MAX_UPLOAD_SIZE_BYTES);
    // Asset documents reuse the task attachment options.
    expect(MAX_ATTACHMENT_SIZE_BYTES).toBe(MAX_UPLOAD_SIZE_BYTES);
  });

  describe('enforced on a real upload route (profile photo)', () => {
    const photoService = {
      upload: jest
        .fn()
        .mockResolvedValue({ profilePhotoUrl: 'emp-1/photo/a.png' }),
    };
    let app: INestApplication<App>;

    beforeAll(async () => {
      const moduleRef = await Test.createTestingModule({
        controllers: [EmployeePhotoController],
        providers: [
          { provide: EmployeePhotoService, useValue: photoService },
          { provide: AuditService, useValue: { log: jest.fn() } },
        ],
      })
        .overrideGuard(JwtAuthGuard)
        .useValue({
          canActivate: (ctx: {
            switchToHttp: () => { getRequest: () => { user?: unknown } };
          }) => {
            ctx.switchToHttp().getRequest().user = { id: 'user-1' };
            return true;
          },
        })
        .compile();
      app = moduleRef.createNestApplication();
      await app.init();
    });

    afterAll(() => app.close());
    beforeEach(() => photoService.upload.mockClear());

    // Uploads must carry a real PNG header to pass the content check.
    const pngOfSize = (bytes: number) => {
      const file = Buffer.alloc(bytes);
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(file);
      return file;
    };

    const upload = (bytes: number) =>
      request(app.getHttpServer())
        .post('/employees/3f2504e0-4f89-41d3-9a0c-0305e82c3301/photo')
        .attach('file', pngOfSize(bytes), {
          filename: 'me.png',
          contentType: 'image/png',
        });

    it('accepts a file of exactly 1 MB', async () => {
      await upload(MAX_UPLOAD_SIZE_BYTES).expect(201);
      expect(photoService.upload).toHaveBeenCalled();
    });

    it('rejects a larger file with a clear 413, before it reaches storage', async () => {
      const res = await upload(MAX_UPLOAD_SIZE_BYTES + 1).expect(413);
      expect(res.body.message).toBe(
        'File is too large. The maximum size is 1 MB.',
      );
      expect(photoService.upload).not.toHaveBeenCalled();
    });
  });
});
