import {
  Catch,
  PayloadTooLargeException,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import type { Request } from 'express';
import { MulterError, memoryStorage } from 'multer';
import { MulterExceptionFilter } from '../tasks/multer-exception.filter';

/**
 * Policy files are shared by the whole company, so they are stored in the
 * same private bucket as employee documents, under their own folder.
 */
export const POLICY_STORAGE_FOLDER = 'company-policies';

/**
 * Policies are often longer than an ID scan, so they get a roomier limit than
 * the 1 MB used for employee documents. The client checks the same number.
 */
export const MAX_POLICY_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_POLICY_SIZE_LABEL = '5 MB';

export const ALLOWED_POLICY_MIME_TYPES = new Set<string>([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

export const policyMulterOptions = {
  storage: memoryStorage(),
  limits: { fileSize: MAX_POLICY_SIZE_BYTES },
  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null, accept: boolean) => void,
  ) => {
    if (!ALLOWED_POLICY_MIME_TYPES.has(file.mimetype)) {
      callback(
        new UnsupportedMediaTypeException(
          'Only PDF, Word (.doc, .docx) or Excel (.xls, .xlsx) files are allowed',
        ),
        false,
      );
      return;
    }
    callback(null, true);
  },
};

/** Same friendly upload errors as everywhere else, but quoting the policy size limit. */
@Catch(MulterError, PayloadTooLargeException)
export class PolicyUploadExceptionFilter extends MulterExceptionFilter {
  protected override readonly sizeLabel = MAX_POLICY_SIZE_LABEL;
}
