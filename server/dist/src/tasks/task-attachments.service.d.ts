import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
export declare class TaskAttachmentsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(taskId: string, userId: string): Promise<({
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
    create(taskId: string, file: Express.Multer.File, userId: string): Promise<{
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
    }>;
    getForDownload(attachmentId: string, userId: string): Promise<{
        attachment: {
            id: string;
            createdAt: Date;
            fileSize: bigint | null;
            mimeType: string | null;
            uploadedBy: string;
            taskId: string;
            fileName: string;
            storageKey: string;
        };
        filePath: string;
    }>;
    remove(attachmentId: string, userId: string): Promise<void>;
}
