import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  PayloadTooLargeException,
} from '@nestjs/common';
import type { Response } from 'express';
import { MulterError } from 'multer';
import { MAX_UPLOAD_SIZE_LABEL } from '../common/upload-limits';

/**
 * Turns upload failures into clear messages. Nest's FileInterceptor already
 * converts multer's size error into a PayloadTooLargeException, so that is
 * caught here too; any raw MulterError is handled as a fallback.
 */
@Catch(MulterError, PayloadTooLargeException)
export class MulterExceptionFilter implements ExceptionFilter {
  /** What the message tells the user the size limit is; routes with their own limit override it. */
  protected readonly sizeLabel: string = MAX_UPLOAD_SIZE_LABEL;

  catch(
    exception: MulterError | PayloadTooLargeException,
    host: ArgumentsHost,
  ) {
    const response = host.switchToHttp().getResponse<Response>();
    const tooLarge =
      exception instanceof PayloadTooLargeException ||
      exception.code === 'LIMIT_FILE_SIZE';

    if (tooLarge) {
      response.status(HttpStatus.PAYLOAD_TOO_LARGE).json({
        statusCode: HttpStatus.PAYLOAD_TOO_LARGE,
        message: `File is too large. The maximum size is ${this.sizeLabel}.`,
        error: 'Payload Too Large',
      });
      return;
    }
    response.status(HttpStatus.BAD_REQUEST).json({
      statusCode: HttpStatus.BAD_REQUEST,
      message: 'File upload failed',
      error: 'Bad Request',
    });
  }
}
