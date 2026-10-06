/** Matches the server's limit for every upload (documents, photos, attachments). */
export const MAX_UPLOAD_BYTES = 1024 * 1024
export const MAX_UPLOAD_LABEL = '1 MB'

/** An error message when the file is too large to upload, otherwise null. */
export const uploadSizeError = (file: File) =>
  file.size > MAX_UPLOAD_BYTES
    ? `"${file.name}" is ${(file.size / (1024 * 1024)).toFixed(1)} MB. Files must be ${MAX_UPLOAD_LABEL} or smaller.`
    : null
