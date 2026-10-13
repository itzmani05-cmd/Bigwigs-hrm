import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import {
  IsString,
  Matches,
  MaxLength,
  MinLength,
  type ValidationOptions,
} from 'class-validator';

/** Trims and lowercases an email so `Jane@X.com` and `jane@x.com` are one account. */
export const NormalizeEmail = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  );

/** Trims surrounding whitespace from a string field. */
export const TrimString = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

// bcrypt only uses the first 72 bytes, so longer passwords are silently truncated.
export const PASSWORD_MAX_BYTES = 72;

/**
 * Password rules for new passwords (sign up and reset): 8+ characters with at
 * least one letter and one number, and no more than bcrypt can hash.
 */
export const IsNewPassword = (options?: ValidationOptions) =>
  applyDecorators(
    IsString(options),
    MinLength(8, { message: 'Password must be at least 8 characters long' }),
    MaxLength(PASSWORD_MAX_BYTES, {
      message: `Password must be at most ${PASSWORD_MAX_BYTES} characters long`,
    }),
    Matches(/[A-Za-z]/, { message: 'Password must contain a letter' }),
    Matches(/\d/, { message: 'Password must contain a number' }),
  );
