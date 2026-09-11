import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { TaskAttachmentsService } from './task-attachments.service';
export declare class TaskAttachmentsController {
    private readonly attachmentsService;
    private readonly auditService;
    constructor(attachmentsService: TaskAttachmentsService, auditService: AuditService);
    list(taskId: string, currentUser: User): Promise<({
        uploader: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        taskId: string;
        fileName: string;
        storageKey: string;
    } & {
        fileSize: number | null;
    })[]>;
    create(taskId: string, file: Express.Multer.File | undefined, currentUser: User): Promise<({
        uploader: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        taskId: string;
        fileName: string;
        storageKey: string;
    } & {
        fileSize: number | null;
    }) | {
        message: string;
    }>;
    download(attachmentId: string, currentUser: User, res: Response): Promise<void>;
    remove(attachmentId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
