import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { VerifiedUploadPipe } from '../common/verified-upload.pipe';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  CreatePolicyDto,
  QueryPoliciesDto,
  UpdatePolicyDto,
} from './dto/policy.dto';
import { PoliciesService } from './policies.service';
import {
  PolicyUploadExceptionFilter,
  policyMulterOptions,
} from './policies.storage';

/**
 * Company policy documents (leave, overtime, shift...). Everyone signed in
 * with `policies:read` can view and download; `policies:manage` (HR, admins)
 * can upload, edit, replace and delete.
 */
@ApiTags('policies')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('policies')
export class PoliciesController {
  constructor(
    private readonly policies: PoliciesService,
    private readonly audit: AuditService,
  ) {}

  @Get()
  @RequirePermissions('policies:read')
  list(@Query() query: QueryPoliciesDto) {
    return this.policies.list(query);
  }

  @Get('categories')
  @RequirePermissions('policies:read')
  categories() {
    return this.policies.categories();
  }

  @Get('acknowledgements/me')
  @RequirePermissions('policies:read')
  myAcknowledgements(@CurrentUser() user: User) {
    return this.policies.listMyAcknowledgements(user.id);
  }

  @Post(':id/acknowledge')
  @RequirePermissions('policies:read')
  async acknowledge(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    const result = await this.policies.acknowledge(id, user.id);
    await this.audit.log({
      actorId: user.id,
      action: 'POLICY_ACKNOWLEDGED',
      entityType: 'PolicyDocument',
      entityId: id,
    });
    return result;
  }

  @Get(':id/url')
  @RequirePermissions('policies:read')
  url(@Param('id', ParseUUIDPipe) id: string) {
    return this.policies.getFileUrl(id);
  }

  @Post()
  @RequirePermissions('policies:manage')
  @ApiConsumes('multipart/form-data')
  @UseFilters(PolicyUploadExceptionFilter)
  @UseInterceptors(FileInterceptor('file', policyMulterOptions))
  async create(
    @Body() dto: CreatePolicyDto,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @CurrentUser() user: User,
  ) {
    if (!file) throw new BadRequestException('A file is required');
    const policy = await this.policies.create(dto, file, user.id);
    await this.audit.log({
      actorId: user.id,
      action: 'POLICY_UPLOADED',
      entityType: 'PolicyDocument',
      entityId: policy.id,
      metadata: { title: policy.title, category: policy.category },
    });
    return policy;
  }

  @Patch(':id')
  @RequirePermissions('policies:manage')
  @ApiConsumes('multipart/form-data')
  @UseFilters(PolicyUploadExceptionFilter)
  @UseInterceptors(FileInterceptor('file', policyMulterOptions))
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePolicyDto,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @CurrentUser() user: User,
  ) {
    const policy = await this.policies.update(id, dto, file);
    await this.audit.log({
      actorId: user.id,
      action: 'POLICY_UPDATED',
      entityType: 'PolicyDocument',
      entityId: id,
      metadata: { replacedFile: Boolean(file) },
    });
    return policy;
  }

  @Delete(':id')
  @RequirePermissions('policies:manage')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    const removed = await this.policies.remove(id);
    await this.audit.log({
      actorId: user.id,
      action: 'POLICY_DELETED',
      entityType: 'PolicyDocument',
      entityId: id,
      metadata: { title: removed.title },
    });
    return { message: 'Policy deleted' };
  }
}
