import type { Request } from 'express';
export declare const MAX_ATTACHMENT_SIZE_BYTES: number;
export declare const ALLOWED_ATTACHMENT_MIME_TYPES: Set<string>;
export declare const getUploadsDir: () => string;
export declare const attachmentMulterOptions: {
    storage: import("multer").StorageEngine;
    limits: {
        fileSize: number;
    };
    fileFilter: (_req: Request, file: Express.Multer.File, callback: (error: Error | null, accept: boolean) => void) => void;
};
