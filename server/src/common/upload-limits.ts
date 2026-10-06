/**
 * Largest file accepted by any upload route: employee documents, profile
 * photos, task attachments and asset documents. Kept small so storage and
 * bandwidth stay cheap; the client checks the same limit before uploading.
 */
export const MAX_UPLOAD_SIZE_BYTES = 1024 * 1024;

export const MAX_UPLOAD_SIZE_LABEL = '1 MB';
