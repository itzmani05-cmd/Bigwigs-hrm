import { UnsupportedMediaTypeException } from '@nestjs/common';
import { matchesDeclaredType } from './file-signature';
import { VerifiedUploadPipe } from './verified-upload.pipe';

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
const pdf = Buffer.from('%PDF-1.7\n...');
const exe = Buffer.from('MZ\x90\x00\x03\x00\x00\x00');
const html = Buffer.from('<html><script>alert(1)</script></html>');

describe('matchesDeclaredType', () => {
  it('accepts files whose bytes match the declared type', () => {
    expect(matchesDeclaredType(png, 'image/png')).toBe(true);
    expect(matchesDeclaredType(pdf, 'application/pdf')).toBe(true);
    expect(matchesDeclaredType(Buffer.from('a,b\n1,2\n'), 'text/csv')).toBe(
      true,
    );
    expect(
      matchesDeclaredType(Buffer.from('PK\x03\x04rest'), 'application/zip'),
    ).toBe(true);
    expect(
      matchesDeclaredType(
        Buffer.from('<?xml version="1.0"?>\n<svg xmlns="x"></svg>'),
        'image/svg+xml',
      ),
    ).toBe(true);
  });

  it('rejects content that does not match the declared type', () => {
    expect(matchesDeclaredType(exe, 'image/png')).toBe(false);
    expect(matchesDeclaredType(exe, 'application/pdf')).toBe(false);
    expect(matchesDeclaredType(html, 'image/svg+xml')).toBe(false);
    expect(matchesDeclaredType(exe, 'text/plain')).toBe(false);
    expect(matchesDeclaredType(png, 'application/pdf')).toBe(false);
  });

  it('rejects empty files and unknown types', () => {
    expect(matchesDeclaredType(Buffer.alloc(0), 'image/png')).toBe(false);
    expect(matchesDeclaredType(png, 'application/x-msdownload')).toBe(false);
  });
});

describe('VerifiedUploadPipe', () => {
  const pipe = new VerifiedUploadPipe();
  const upload = (buffer: Buffer, mimetype: string) =>
    ({ buffer, mimetype }) as Express.Multer.File;

  it('passes a genuine file and an absent file through', () => {
    const file = upload(png, 'image/png');
    expect(pipe.transform(file)).toBe(file);
    expect(pipe.transform(undefined)).toBeUndefined();
  });

  it('rejects a disguised file', () => {
    expect(() => pipe.transform(upload(exe, 'image/png'))).toThrow(
      UnsupportedMediaTypeException,
    );
  });
});
