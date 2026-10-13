import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Res,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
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
import { MulterExceptionFilter } from '../tasks/multer-exception.filter';
import { attachmentMulterOptions } from '../tasks/task-attachments.storage';
import { AssetsService } from './assets.service';
import {
  AssignAssetDto,
  ResolveMaintenanceDto,
  ReturnAssetDto,
  StartMaintenanceDto,
  UploadAssetDocumentDto,
} from './dto/asset-actions.dto';
import { CreateAssetDto } from './dto/create-asset.dto';
import { QueryAssetsDto } from './dto/query-assets.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { VerifiedUploadPipe } from '../common/verified-upload.pipe';

@ApiTags('assets')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('assets')
export class AssetsController {
  constructor(
    private readonly assetsService: AssetsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('assets:read')
  list(@Query() query: QueryAssetsDto) {
    return this.assetsService.list(query);
  }

  @Get('filters')
  @RequirePermissions('assets:read')
  filters() {
    return this.assetsService.filters();
  }

  @Get('assignable-employees')
  @RequirePermissions('assets:assign')
  assignableEmployees(@Query('search') search?: string) {
    return this.assetsService.assignableEmployees(search);
  }

  @Get('documents/:documentId/download')
  @RequirePermissions('assets:read')
  async downloadDocument(
    @Param('documentId', ParseUUIDPipe) documentId: string,
    @Res() res: Response,
  ) {
    const { document, filePath } =
      await this.assetsService.getDocumentForDownload(documentId);
    res.download(filePath, document.documentName);
  }

  @Delete('documents/:documentId')
  @RequirePermissions('assets:update')
  async removeDocument(
    @Param('documentId', ParseUUIDPipe) documentId: string,
    @CurrentUser() currentUser: User,
  ) {
    const document = await this.assetsService.removeDocument(documentId);
    await this.log(currentUser, 'ASSET_DOCUMENT_DELETED', document.assetId, {
      documentId,
      documentName: document.documentName,
    });
    return { message: 'Document deleted' };
  }

  @Get(':id')
  @RequirePermissions('assets:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.assetsService.get(id);
  }

  @Post()
  @RequirePermissions('assets:create')
  async create(@Body() dto: CreateAssetDto, @CurrentUser() currentUser: User) {
    const asset = await this.assetsService.create(dto, currentUser.id);
    await this.log(currentUser, 'ASSET_CREATED', asset.id, {
      assetTag: asset.assetTag,
      name: asset.name,
    });
    return asset;
  }

  @Patch(':id')
  @RequirePermissions('assets:update')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAssetDto,
    @CurrentUser() currentUser: User,
  ) {
    const asset = await this.assetsService.update(id, dto, currentUser.id);
    await this.log(currentUser, 'ASSET_UPDATED', id, {
      fields: Object.keys(dto),
    });
    return asset;
  }

  @Delete(':id')
  @RequirePermissions('assets:delete')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.assetsService.remove(id);
    await this.log(currentUser, 'ASSET_DELETED', id);
    return { message: 'Asset deleted' };
  }

  @Post(':id/assign')
  @RequirePermissions('assets:assign')
  async assign(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignAssetDto,
    @CurrentUser() currentUser: User,
  ) {
    const asset = await this.assetsService.assign(id, dto, currentUser.id);
    await this.log(currentUser, 'ASSET_ASSIGNED', id, {
      employeeId: dto.employeeId,
    });
    return asset;
  }

  @Post(':id/return')
  @RequirePermissions('assets:assign')
  async markReturned(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReturnAssetDto,
    @CurrentUser() currentUser: User,
  ) {
    const asset = await this.assetsService.markReturned(
      id,
      dto,
      currentUser.id,
    );
    await this.log(currentUser, 'ASSET_RETURNED', id);
    return asset;
  }

  @Post(':id/maintenance')
  @RequirePermissions('assets:maintain')
  async startMaintenance(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: StartMaintenanceDto,
    @CurrentUser() currentUser: User,
  ) {
    const asset = await this.assetsService.startMaintenance(
      id,
      dto,
      currentUser.id,
    );
    await this.log(currentUser, 'ASSET_MAINTENANCE_STARTED', id);
    return asset;
  }

  @Post(':id/maintenance/resolve')
  @RequirePermissions('assets:maintain')
  async resolveMaintenance(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ResolveMaintenanceDto,
    @CurrentUser() currentUser: User,
  ) {
    const asset = await this.assetsService.resolveMaintenance(
      id,
      dto,
      currentUser.id,
    );
    await this.log(currentUser, 'ASSET_MAINTENANCE_RESOLVED', id);
    return asset;
  }

  @Post(':id/retire')
  @RequirePermissions('assets:retire')
  async retire(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.assetsService.retire(id, currentUser.id);
    // Logged before the read: the audit row feeds the asset's history.
    await this.log(currentUser, 'ASSET_RETIRED', id);
    return this.assetsService.get(id);
  }

  @Post(':id/restore')
  @RequirePermissions('assets:retire')
  async restore(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.assetsService.restore(id, currentUser.id);
    await this.log(currentUser, 'ASSET_RESTORED', id);
    return this.assetsService.get(id);
  }

  @Post(':id/documents')
  @RequirePermissions('assets:update')
  @UseFilters(MulterExceptionFilter)
  @UseInterceptors(FileInterceptor('file', attachmentMulterOptions))
  async uploadDocument(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @Body() dto: UploadAssetDocumentDto,
    @CurrentUser() currentUser: User,
  ) {
    if (!file) return { message: 'No file was uploaded' };
    const document = await this.assetsService.addDocument(
      id,
      file,
      dto.documentType,
      currentUser.id,
    );
    await this.log(currentUser, 'ASSET_DOCUMENT_UPLOADED', id, {
      documentId: document.id,
      documentName: document.documentName,
    });
    return document;
  }

  private log(
    currentUser: User,
    action: string,
    assetId: string,
    metadata?: Record<string, unknown>,
  ) {
    return this.auditService.log({
      actorId: currentUser.id,
      action,
      entityType: 'Asset',
      entityId: assetId,
      metadata,
    });
  }
}
