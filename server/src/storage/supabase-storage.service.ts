import {
  Injectable,
  InternalServerErrorException,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';

/**
 * Thin wrapper over the Supabase Storage REST API, used server-side with the
 * service-role key so buckets can stay private. Files are served to the
 * browser through short-lived signed URLs.
 */
@Injectable()
export class SupabaseStorageService {
  private readonly logger = new Logger(SupabaseStorageService.name);

  private get config() {
    const url = process.env.SUPABASE_URL?.replace(/\/+$/, '');
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new ServiceUnavailableException(
        'File storage is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)',
      );
    }
    return { url, key };
  }

  private headers(key: string, extra: Record<string, string> = {}) {
    return { Authorization: `Bearer ${key}`, apikey: key, ...extra };
  }

  private encodePath(path: string) {
    return path.split('/').map(encodeURIComponent).join('/');
  }

  async upload(
    bucket: string,
    path: string,
    body: Buffer,
    contentType: string,
  ): Promise<void> {
    const { url, key } = this.config;
    const response = await fetch(
      `${url}/storage/v1/object/${bucket}/${this.encodePath(path)}`,
      {
        method: 'POST',
        headers: this.headers(key, {
          'Content-Type': contentType,
          'x-upsert': 'false',
        }),
        body: new Uint8Array(body),
      },
    );
    if (!response.ok) {
      this.logger.error(
        `Upload to ${bucket}/${path} failed: ${response.status} ${await response.text()}`,
      );
      throw new InternalServerErrorException('Could not upload file');
    }
  }

  async createSignedUrl(
    bucket: string,
    path: string,
    expiresInSeconds = 300,
  ): Promise<string> {
    const { url, key } = this.config;
    const response = await fetch(
      `${url}/storage/v1/object/sign/${bucket}/${this.encodePath(path)}`,
      {
        method: 'POST',
        headers: this.headers(key, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ expiresIn: expiresInSeconds }),
      },
    );
    if (!response.ok) {
      this.logger.error(
        `Signing ${bucket}/${path} failed: ${response.status} ${await response.text()}`,
      );
      throw new InternalServerErrorException('Could not open file');
    }
    const { signedURL } = (await response.json()) as { signedURL: string };
    return `${url}/storage/v1${signedURL}`;
  }

  /** Best-effort delete; a failure is logged, not thrown. */
  async remove(bucket: string, paths: string[]): Promise<void> {
    if (paths.length === 0) return;
    try {
      const { url, key } = this.config;
      const response = await fetch(`${url}/storage/v1/object/${bucket}`, {
        method: 'DELETE',
        headers: this.headers(key, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ prefixes: paths }),
      });
      if (!response.ok) {
        this.logger.warn(
          `Delete from ${bucket} failed: ${response.status} ${await response.text()}`,
        );
      }
    } catch (error) {
      this.logger.warn(`Delete from ${bucket} failed: ${String(error)}`);
    }
  }
}
