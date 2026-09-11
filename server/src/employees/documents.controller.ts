import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CreateDocumentDto } from './dto/create-document.dto';
import { DocumentsService } from './documents.service';

@ApiTags('employee-documents')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/documents')
export class DocumentsController {
  constructor(
    private readonly documentsService: DocumentsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('employee-documents:read')
  list(@Param('employeeId') employeeId: string) {
    return this.documentsService.list(employeeId);
  }

  @Post()
  @RequirePermissions('employee-documents:create')
  create(
    @Param('employeeId') employeeId: string,
    @Body() dto: CreateDocumentDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.documentsService.create(employeeId, dto, currentUser.id);
  }

  @Patch(':documentId/verify')
  @RequirePermissions('employee-documents:verify')
  async verify(
    @Param('employeeId') employeeId: string,
    @Param('documentId') documentId: string,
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
    return document;
  }

  @Delete(':documentId')
  @RequirePermissions('employee-documents:delete')
  async remove(
    @Param('employeeId') employeeId: string,
    @Param('documentId') documentId: string,
  ) {
    await this.documentsService.remove(employeeId, documentId);
    return { message: 'Document deleted' };
  }
}
