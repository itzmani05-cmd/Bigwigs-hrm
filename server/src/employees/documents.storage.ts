import { UnsupportedMediaTypeException } from '@nestjs/common';
import type { Request } from 'express';
import { memoryStorage } from 'multer';

export const EMPLOYEE_DOCUMENTS_BUCKET = () =>
  process.env.SUPABASE_EMPLOYEE_DOCUMENTS_BUCKET ?? 'employee_details';

export const MAX_DOCUMENT_SIZE_BYTES = 10 * 1024 * 1024;

export const ALLOWED_DOCUMENT_MIME_TYPES = new Set<string>([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export const documentMulterOptions = {
  storage: memoryStorage(),
  limits: { fileSize: MAX_DOCUMENT_SIZE_BYTES },
  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null, accept: boolean) => void,
  ) => {
    if (!ALLOWED_DOCUMENT_MIME_TYPES.has(file.mimetype)) {
      callback(
        new UnsupportedMediaTypeException(
          'Only PDF, PNG, JPEG or WebP files are allowed',
        ),
        false,
      );
      return;
    }
    callback(null, true);
  },
};
