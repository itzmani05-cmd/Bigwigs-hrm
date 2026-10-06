import { UnsupportedMediaTypeException } from '@nestjs/common';
import type { Request } from 'express';
import { memoryStorage } from 'multer';
import { MAX_UPLOAD_SIZE_BYTES } from '../common/upload-limits';

/** Private bucket holding employee documents and profile photos. */
export const EMPLOYEE_DOCUMENTS_BUCKET = () =>
  process.env.SUPABASE_EMPLOYEE_DOCUMENTS_BUCKET ?? 'employee_details';

export const MAX_DOCUMENT_SIZE_BYTES = MAX_UPLOAD_SIZE_BYTES;
export const MAX_PHOTO_SIZE_BYTES = MAX_UPLOAD_SIZE_BYTES;

export const ALLOWED_DOCUMENT_MIME_TYPES = new Set<string>([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export const ALLOWED_PHOTO_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/webp',
]);

/** Keeps uploads in memory so they can be streamed straight to Supabase. */
const memoryUploadOptions = (
  maxBytes: number,
  allowed: Set<string>,
  rejectMessage: string,
) => ({
  storage: memoryStorage(),
  limits: { fileSize: maxBytes },
  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null, accept: boolean) => void,
  ) => {
    if (!allowed.has(file.mimetype)) {
      callback(new UnsupportedMediaTypeException(rejectMessage), false);
      return;
    }
    callback(null, true);
  },
});

export const documentMulterOptions = memoryUploadOptions(
  MAX_DOCUMENT_SIZE_BYTES,
  ALLOWED_DOCUMENT_MIME_TYPES,
  'Only PDF, PNG, JPEG or WebP files are allowed',
);

export const photoMulterOptions = memoryUploadOptions(
  MAX_PHOTO_SIZE_BYTES,
  ALLOWED_PHOTO_MIME_TYPES,
  'Only PNG, JPEG or WebP images are allowed',
);
