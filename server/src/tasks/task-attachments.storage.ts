import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { extname, resolve } from 'path';
import { UnsupportedMediaTypeException } from '@nestjs/common';
import type { Request } from 'express';
import { MAX_UPLOAD_SIZE_BYTES } from '../common/upload-limits';

/** Also used for asset documents, which share these upload options. */
export const MAX_ATTACHMENT_SIZE_BYTES = MAX_UPLOAD_SIZE_BYTES;

export const ALLOWED_ATTACHMENT_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/zip',
  'text/plain',
  'text/csv',
]);

export const getUploadsDir = (): string => {
  const dir = resolve(process.cwd(), process.env.UPLOADS_DIR ?? './uploads');
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  return dir;
};

export const attachmentMulterOptions = {
  storage: diskStorage({
    destination: (
      _req: Request,
      _file: Express.Multer.File,
      callback: (error: Error | null, destination: string) => void,
    ) => callback(null, getUploadsDir()),
    filename: (
      _req: Request,
      file: Express.Multer.File,
      callback: (error: Error | null, filename: string) => void,
    ) => {
      // Never trust the original filename as a storage path — always a fresh random key.
      callback(
        null,
        `${randomUUID()}${extname(file.originalname).toLowerCase()}`,
      );
    },
  }),
  limits: { fileSize: MAX_ATTACHMENT_SIZE_BYTES },
  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null, accept: boolean) => void,
  ) => {
    if (!ALLOWED_ATTACHMENT_MIME_TYPES.has(file.mimetype)) {
      callback(
        new UnsupportedMediaTypeException(
          `File type "${file.mimetype}" is not allowed`,
        ),
        false,
      );
      return;
    }
    callback(null, true);
  },
};
