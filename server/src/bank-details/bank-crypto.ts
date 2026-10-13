import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'node:crypto';
import { ServiceUnavailableException } from '@nestjs/common';

const VERSION = 'v1';
const KEY_BYTES = 32;

/**
 * Bank account numbers are stored encrypted (AES-256-GCM) so a database leak
 * or backup doesn't expose them. The key comes from BANK_DATA_KEY: 32 bytes as
 * base64 or 64 hex characters (e.g. `openssl rand -base64 32`).
 *
 * Outside production a key is derived from JWT_SECRET so local development
 * works without setup. In production the key must be set explicitly; until it
 * is, bank-detail routes refuse to run instead of silently using a weak key.
 */
const parseKey = (raw: string): Buffer | null => {
  const value = raw.trim();
  if (/^[0-9a-fA-F]{64}$/.test(value)) return Buffer.from(value, 'hex');
  const decoded = Buffer.from(value, 'base64');
  return decoded.length === KEY_BYTES ? decoded : null;
};

export const getBankKey = (): Buffer => {
  const configured = process.env.BANK_DATA_KEY;
  if (configured) {
    const key = parseKey(configured);
    if (!key) {
      throw new ServiceUnavailableException(
        'BANK_DATA_KEY must be 32 bytes, as base64 or 64 hex characters',
      );
    }
    return key;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new ServiceUnavailableException(
      'Bank detail encryption is not configured on the server (BANK_DATA_KEY)',
    );
  }
  return createHash('sha256')
    .update(`bank-data:${process.env.JWT_SECRET ?? 'dev'}`)
    .digest();
};

export const encryptAccountNumber = (plain: string): string => {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', getBankKey(), iv);
  const data = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  return [
    VERSION,
    iv.toString('base64'),
    cipher.getAuthTag().toString('base64'),
    data.toString('base64'),
  ].join(':');
};

export const decryptAccountNumber = (stored: string): string => {
  const [version, iv, tag, data] = stored.split(':');
  if (version !== VERSION || !iv || !tag || !data) {
    throw new Error('Unrecognised encrypted account number format');
  }
  const decipher = createDecipheriv(
    'aes-256-gcm',
    getBankKey(),
    Buffer.from(iv, 'base64'),
  );
  decipher.setAuthTag(Buffer.from(tag, 'base64'));
  return Buffer.concat([
    decipher.update(Buffer.from(data, 'base64')),
    decipher.final(),
  ]).toString('utf8');
};

/** "XXXXXX1234" — enough to recognise the account, never enough to use it. */
export const maskAccountNumber = (last4: string): string => `XXXXXX${last4}`;
