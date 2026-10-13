/**
 * Checks an uploaded file's real bytes against the MIME type the client
 * claimed. Multer's `mimetype` is just the request's Content-Type header, so
 * on its own it lets a renamed script or executable through.
 */

export const SIGNATURE_BYTES_NEEDED = 4096;

const startsWith = (head: Buffer, bytes: number[], offset = 0) =>
  head.length >= offset + bytes.length &&
  bytes.every((byte, index) => head[offset + index] === byte);

const ascii = (head: Buffer, start: number, end: number) =>
  head.subarray(start, end).toString('latin1');

const isPdf = (head: Buffer) => ascii(head, 0, 1024).includes('%PDF-');
const isPng = (head: Buffer) =>
  startsWith(head, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const isJpeg = (head: Buffer) => startsWith(head, [0xff, 0xd8, 0xff]);
const isGif = (head: Buffer) =>
  ascii(head, 0, 6) === 'GIF87a' || ascii(head, 0, 6) === 'GIF89a';
const isWebp = (head: Buffer) =>
  ascii(head, 0, 4) === 'RIFF' && ascii(head, 8, 12) === 'WEBP';
// OOXML documents and plain zips are all ZIP containers.
const isZip = (head: Buffer) =>
  startsWith(head, [0x50, 0x4b, 0x03, 0x04]) ||
  startsWith(head, [0x50, 0x4b, 0x05, 0x06]);
// Legacy .doc/.xls/.ppt share the OLE2 compound-file header.
const isOle = (head: Buffer) =>
  startsWith(head, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
const isSvg = (head: Buffer) => {
  const decoded = head.toString('utf8');
  // Skip a byte-order mark if there is one.
  const text = (
    decoded.charCodeAt(0) === 0xfeff ? decoded.slice(1) : decoded
  ).trimStart();
  return /^(<\?xml[\s\S]*?\?>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE[^>]*>\s*)?<svg[\s>]/i.test(
    text,
  );
};
/** Text has no NUL bytes and no other binary control characters. */
const isText = (head: Buffer) => {
  for (const byte of head) {
    if (byte === 0) return false;
    if (byte < 0x20 && byte !== 0x09 && byte !== 0x0a && byte !== 0x0d) {
      return false;
    }
  }
  return true;
};

const OOXML_TYPES = [
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
];

const OLE_TYPES = [
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint',
];

const CHECKS: Record<string, (head: Buffer) => boolean> = {
  'application/pdf': isPdf,
  'image/png': isPng,
  'image/jpeg': isJpeg,
  'image/gif': isGif,
  'image/webp': isWebp,
  'image/svg+xml': isSvg,
  'application/zip': isZip,
  'text/plain': isText,
  'text/csv': isText,
  ...Object.fromEntries(OOXML_TYPES.map((type) => [type, isZip])),
  ...Object.fromEntries(OLE_TYPES.map((type) => [type, isOle])),
};

/**
 * True when `head` (the first bytes of the file) looks like `declaredMime`.
 * Types we have no signature for are rejected, so a new allowed type must be
 * added here too.
 */
export const matchesDeclaredType = (
  head: Buffer,
  declaredMime: string,
): boolean => {
  const check = CHECKS[declaredMime];
  return check ? head.length > 0 && check(head) : false;
};
