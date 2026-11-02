import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Res,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { MulterExceptionFilter } from './multer-exception.filter';
import { attachmentMulterOptions } from './task-attachments.storage';
import { TaskAttachmentsService } from './task-attachments.service';
import { VerifiedUploadPipe } from '../common/verified-upload.pipe';

@ApiTags('task-attachments')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class TaskAttachmentsController {
  constructor(
    private readonly attachmentsService: TaskAttachmentsService,
    private readonly auditService: AuditService,
  ) {}

  @Get('tasks/:taskId/attachments')
  @RequirePermissions('task-attachments:read')
  list(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.attachmentsService.list(taskId, currentUser.id);
  }

  @Post('tasks/:taskId/attachments')
  @RequirePermissions('task-attachments:create')
  @UseFilters(MulterExceptionFilter)
  @UseInterceptors(FileInterceptor('file', attachmentMulterOptions))
  async create(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @CurrentUser() currentUser: User,
  ) {
    if (!file) {
      return { message: 'No file was uploaded' };
    }
    const attachment = await this.attachmentsService.create(
      taskId,
      file,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_ATTACHMENT_UPLOADED',
      entityType: 'Task',
      entityId: taskId,
      metadata: { attachmentId: attachment.id, fileName: attachment.fileName },
    });
    return attachment;
  }

  @Get('attachments/:attachmentId/download')
  @RequirePermissions('task-attachments:read')
  async download(
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    const { attachment, filePath } =
      await this.attachmentsService.getForDownload(
        attachmentId,
        currentUser.id,
      );
    res.download(filePath, attachment.fileName);
  }

  @Delete('attachments/:attachmentId')
  @RequirePermissions('task-attachments:delete')
  async remove(
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.attachmentsService.remove(attachmentId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_ATTACHMENT_DELETED',
      entityType: 'TaskAttachment',
      entityId: attachmentId,
    });
    return { message: 'Attachment deleted' };
  }
}
