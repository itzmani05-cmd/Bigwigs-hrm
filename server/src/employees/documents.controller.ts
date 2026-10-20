import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { MulterExceptionFilter } from '../tasks/multer-exception.filter';
import { CreateDocumentDto } from './dto/create-document.dto';
import { DocumentsService } from './documents.service';
import {
  ELEVATED_DOCUMENT_KEYS,
  EmployeeAccessService,
} from './employee-access.service';
import { documentMulterOptions } from './documents.storage';
import { NotificationEventsService } from '../notifications/notification-events.service';
import { VerifiedUploadPipe } from '../common/verified-upload.pipe';

@ApiTags('employee-documents')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/documents')
export class DocumentsController {
  constructor(
    private readonly documentsService: DocumentsService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
    private readonly access: EmployeeAccessService,
  ) {}

  @Get()
  @RequirePermissions('employee-documents:read')
  async list(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_DOCUMENT_KEYS,
    );
    return this.documentsService.list(employeeId);
  }

  @Post()
  @RequirePermissions('employee-documents:create')
  @ApiConsumes('multipart/form-data')
  @UseFilters(MulterExceptionFilter)
  @UseInterceptors(FileInterceptor('file', documentMulterOptions))
  async create(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: CreateDocumentDto,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_DOCUMENT_KEYS,
    );
    if (!file) {
      throw new BadRequestException('A file is required');
    }
    const document = await this.documentsService.create(
      employeeId,
      dto,
      file,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'DOCUMENT_UPLOADED',
      entityType: 'EmployeeDocument',
      entityId: document.id,
      metadata: { employeeId, documentType: document.documentType },
    });
    return document;
  }

  @Get(':documentId/url')
  @RequirePermissions('employee-documents:read')
  async getFileUrl(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('documentId', ParseUUIDPipe) documentId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_DOCUMENT_KEYS,
    );
    return this.documentsService.getFileUrl(employeeId, documentId);
  }

  @Patch(':documentId/verify')
  @RequirePermissions('employee-documents:verify')
  async verify(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('documentId', ParseUUIDPipe) documentId: string,
    @CurrentUser() currentUser: User,
  ) {
    const document = await this.documentsService.verify(
      employeeId,
      documentId,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'DOCUMENT_VERIFIED',
      entityType: 'EmployeeDocument',
      entityId: documentId,
    });
    void this.notificationEvents.documentVerified(documentId);
    return document;
  }

  /**
   * HR (employee-documents:delete) can remove any document. Anyone else who can
   * upload may remove only their own not-yet-verified uploads.
   */
  @Delete(':documentId')
  async remove(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('documentId', ParseUUIDPipe) documentId: string,
    @CurrentUser() currentUser: User,
  ) {
    if (
      await this.access.hasPermission(currentUser, 'employee-documents:delete')
    ) {
      await this.documentsService.remove(employeeId, documentId);
    } else {
      if (
        !(await this.access.hasPermission(
          currentUser,
          'employee-documents:create',
        ))
      ) {
        throw new ForbiddenException(
          'Missing permission(s): employee-documents:delete',
        );
      }
      await this.access.assertSelfOrElevated(
        currentUser,
        employeeId,
        ELEVATED_DOCUMENT_KEYS,
      );
      await this.documentsService.removeOwnUnverified(
        employeeId,
        documentId,
        currentUser.id,
      );
    }
    return { message: 'Document deleted' };
  }
}
