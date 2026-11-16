import { existsSync, unlink } from 'fs';
import { join } from 'path';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import { getUploadsDir } from './task-attachments.storage';

const UPLOADER_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
} as const;

// fileSize is a Prisma BigInt; native JSON.stringify cannot serialize BigInt,
// so every attachment returned to a controller must go through this first.
const serializeAttachment = <T extends { fileSize: bigint | null }>(
  attachment: T,
) => ({
  ...attachment,
  fileSize: attachment.fileSize === null ? null : Number(attachment.fileSize),
});

@Injectable()
export class TaskAttachmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(taskId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);
    const attachments = await this.prisma.taskAttachment.findMany({
      where: { taskId },
      include: { uploader: { select: UPLOADER_SELECT } },
      orderBy: { createdAt: 'desc' },
    });
    return attachments.map(serializeAttachment);
  }

  async create(taskId: string, file: Express.Multer.File, userId: string) {
    // The upload is already on disk when we get here. If the caller turns out
    // not to be allowed (unknown task, not a member, viewer), the file must go
    // too - otherwise any signed-in user could fill the disk with refused uploads.
    let uploadedBy: string;
    try {
      const projectId = await this.access.projectIdForTask(taskId);
      const { employeeId } = await this.access.assertWriter(projectId, userId);
      uploadedBy = employeeId ?? (await this.access.requireEmployeeId(userId));
    } catch (error) {
      unlink(file.path, () => undefined);
      throw error;
    }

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

  async getForDownload(attachmentId: string, userId: string) {
    const projectId = await this.access.projectIdForAttachment(attachmentId);
    await this.access.assertMember(projectId, userId);

    const attachment = await this.prisma.taskAttachment.findUnique({
      where: { id: attachmentId },
    });
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }

    const filePath = join(getUploadsDir(), attachment.storageKey);
    if (!existsSync(filePath)) {
      throw new NotFoundException('Attachment file is no longer available');
    }

    return { attachment, filePath };
  }

  async remove(attachmentId: string, userId: string) {
    const projectId = await this.access.projectIdForAttachment(attachmentId);
    const { employeeId } = await this.access.assertMember(projectId, userId);

    const attachment = await this.prisma.taskAttachment.findUnique({
      where: { id: attachmentId },
    });
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }

    if (attachment.uploadedBy !== employeeId) {
      const canModerate = await this.access
        .assertManager(projectId, userId)
        .then(
          () => true,
          () => false,
        );
      if (!canModerate) {
        throw new ForbiddenException(
          'You can only delete your own attachments',
        );
      }
    }

    await this.prisma.taskAttachment.delete({ where: { id: attachmentId } });

    const filePath = join(getUploadsDir(), attachment.storageKey);
    unlink(filePath, () => {
      // Best-effort cleanup — a missing file on disk must not fail the request.
    });
  }
}
