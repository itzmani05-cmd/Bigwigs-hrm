"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachmentMulterOptions = exports.getUploadsDir = exports.ALLOWED_ATTACHMENT_MIME_TYPES = exports.MAX_ATTACHMENT_SIZE_BYTES = void 0;
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const multer_1 = require("multer");
const path_1 = require("path");
const common_1 = require("@nestjs/common");
exports.MAX_ATTACHMENT_SIZE_BYTES = 25 * 1024 * 1024;
exports.ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'image/svg+xml',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/zip',
    'text/plain',
    'text/csv',
]);
const getUploadsDir = () => {
    const dir = (0, path_1.resolve)(process.cwd(), process.env.UPLOADS_DIR ?? './uploads');
    if (!(0, fs_1.existsSync)(dir)) {
        (0, fs_1.mkdirSync)(dir, { recursive: true });
    }
    return dir;
};
exports.getUploadsDir = getUploadsDir;
exports.attachmentMulterOptions = {
    storage: (0, multer_1.diskStorage)({
        destination: (_req, _file, callback) => callback(null, (0, exports.getUploadsDir)()),
        filename: (_req, file, callback) => {
            callback(null, `${(0, crypto_1.randomUUID)()}${(0, path_1.extname)(file.originalname).toLowerCase()}`);
        },
    }),
    limits: { fileSize: exports.MAX_ATTACHMENT_SIZE_BYTES },
    fileFilter: (_req, file, callback) => {
        if (!exports.ALLOWED_ATTACHMENT_MIME_TYPES.has(file.mimetype)) {
            callback(new common_1.UnsupportedMediaTypeException(`File type "${file.mimetype}" is not allowed`), false);
            return;
        }
        callback(null, true);
    },
};
//# sourceMappingURL=task-attachments.storage.js.map