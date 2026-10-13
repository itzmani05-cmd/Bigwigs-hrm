import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AssetRequestsService } from './asset-requests.service';
import {
  CreateAssetRequestDto,
  QueryAssetRequestsDto,
  ReviewAssetRequestDto,
} from './dto/asset-requests.dto';
import { NotificationEventsService } from '../notifications/notification-events.service';

/** Asset managers review what employees ask for. */
@ApiTags('asset-requests')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('asset-requests')
export class AssetRequestsController {
  constructor(
    private readonly requestsService: AssetRequestsService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get()
  @RequirePermissions('asset-requests:review')
  list(@Query() query: QueryAssetRequestsDto) {
    return this.requestsService.list(query);
  }

  @Post(':id/approve')
  @RequirePermissions('asset-requests:review')
  async approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReviewAssetRequestDto,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.requestsService.approve(
      id,
      dto.comments,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ASSET_REQUEST_APPROVED',
      entityType: 'AssetRequest',
      entityId: id,
      metadata: {
        requestType: request.requestType,
        assetId: request.asset?.id,
      },
    });
    void this.notificationEvents.assetRequestDecided(
      id,
      'APPROVED',
      dto.comments,
    );
    return request;
  }

  @Post(':id/reject')
  @RequirePermissions('asset-requests:review')
  async reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReviewAssetRequestDto,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.requestsService.reject(
      id,
      dto.comments,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ASSET_REQUEST_REJECTED',
      entityType: 'AssetRequest',
      entityId: id,
    });
    void this.notificationEvents.assetRequestDecided(
      id,
      'REJECTED',
      dto.comments,
    );
    return request;
  }
}

/** The signed-in employee's own assets and requests. */
@ApiTags('my-assets')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('my-assets')
export class MyAssetsController {
  constructor(
    private readonly requestsService: AssetRequestsService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get()
  @RequirePermissions('my-assets:read')
  overview(@CurrentUser() currentUser: User) {
    return this.requestsService.myOverview(currentUser.id);
  }

  @Post('requests')
  @RequirePermissions('my-assets:request')
  async createRequest(
    @Body() dto: CreateAssetRequestDto,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.requestsService.createRequest(
      currentUser.id,
      dto,
    );
    void this.notificationEvents.assetRequested(request.id);
    return request;
  }

  @Post('requests/:id/cancel')
  @RequirePermissions('my-assets:request')
  cancelRequest(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.requestsService.cancelRequest(currentUser.id, id);
  }
}
