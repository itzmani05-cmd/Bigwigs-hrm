import {
  Injectable,
  type PipeTransform,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import { closeSync, openSync, readSync, unlink } from 'fs';
import { matchesDeclaredType, SIGNATURE_BYTES_NEEDED } from './file-signature';

const readHead = (path: string): Buffer => {
  const fd = openSync(path, 'r');
  try {
    const buffer = Buffer.alloc(SIGNATURE_BYTES_NEEDED);
    const bytesRead = readSync(fd, buffer, 0, SIGNATURE_BYTES_NEEDED, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    closeSync(fd);
  }
};

/**
 * Use on `@UploadedFile()`: rejects (and deletes, for disk uploads) a file
 * whose content doesn't match the MIME type it was uploaded as.
 */
@Injectable()
export class VerifiedUploadPipe implements PipeTransform<
  Express.Multer.File | undefined
> {
  transform(file: Express.Multer.File | undefined) {
    if (!file) return file;

    const head = file.buffer
      ? file.buffer.subarray(0, SIGNATURE_BYTES_NEEDED)
      : readHead(file.path);

    if (!matchesDeclaredType(head, file.mimetype)) {
      if (file.path) {
        unlink(file.path, () => undefined);
      }
      throw new UnsupportedMediaTypeException(
        "The file's contents don't match its file type",
      );
    }
    return file;
  }
}
