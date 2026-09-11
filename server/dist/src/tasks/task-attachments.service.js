"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskAttachmentsService = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const task_attachments_storage_1 = require("./task-attachments.storage");
const UPLOADER_SELECT = {
    id: true,
    employeeCode: true,
    firstName: true,
    lastName: true,
    displayName: true,
    profilePhotoUrl: true,
};
const serializeAttachment = (attachment) => ({
    ...attachment,
    fileSize: attachment.fileSize === null ? null : Number(attachment.fileSize),
});
let TaskAttachmentsService = class TaskAttachmentsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(taskId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const attachments = await this.prisma.taskAttachment.findMany({
            where: { taskId },
            include: { uploader: { select: UPLOADER_SELECT } },
            orderBy: { createdAt: 'desc' },
        });
        return attachments.map(serializeAttachment);
    }
    async create(taskId, file, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        const { employeeId } = await this.access.assertMember(projectId, userId);
        const uploadedBy = employeeId ?? (await this.access.requireEmployeeId(userId));
        const attachment = await this.prisma.taskAttachment.create({
            data: {
                taskId,
                uploadedBy,
                fileName: file.originalname,
                storageKey: file.filename,
                mimeType: file.mimetype,
                fileSize: BigInt(file.size),
            },
            include: { uploader: { select: UPLOADER_SELECT } },
        });
        return serializeAttachment(attachment);
    }
    async getForDownload(attachmentId, userId) {
        const projectId = await this.access.projectIdForAttachment(attachmentId);
        await this.access.assertMember(projectId, userId);
        const attachment = await this.prisma.taskAttachment.findUnique({
            where: { id: attachmentId },
        });
        if (!attachment) {
            throw new common_1.NotFoundException('Attachment not found');
        }
        const filePath = (0, path_1.join)((0, task_attachments_storage_1.getUploadsDir)(), attachment.storageKey);
        if (!(0, fs_1.existsSync)(filePath)) {
            throw new common_1.NotFoundException('Attachment file is no longer available');
        }
        return { attachment, filePath };
    }
    async remove(attachmentId, userId) {
        const projectId = await this.access.projectIdForAttachment(attachmentId);
        const { employeeId } = await this.access.assertMember(projectId, userId);
        const attachment = await this.prisma.taskAttachment.findUnique({
            where: { id: attachmentId },
        });
        if (!attachment) {
            throw new common_1.NotFoundException('Attachment not found');
        }
        if (attachment.uploadedBy !== employeeId) {
            const canModerate = await this.access
                .assertManager(projectId, userId)
                .then(() => true, () => false);
            if (!canModerate) {
                throw new common_1.ForbiddenException('You can only delete your own attachments');
            }
        }
        await this.prisma.taskAttachment.delete({ where: { id: attachmentId } });
        const filePath = (0, path_1.join)((0, task_attachments_storage_1.getUploadsDir)(), attachment.storageKey);
        (0, fs_1.unlink)(filePath, () => {
        });
    }
};
exports.TaskAttachmentsService = TaskAttachmentsService;
exports.TaskAttachmentsService = TaskAttachmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], TaskAttachmentsService);
//# sourceMappingURL=task-attachments.service.js.map