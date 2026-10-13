import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  MarkPaidDto,
  SettlementLineDto,
  UpdateSettlementLineDto,
} from './dto/settlement.dto';
import { SettlementService } from './settlement.service';

@ApiTags('exits')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('exits')
export class SettlementController {
  constructor(private readonly settlements: SettlementService) {}

  @Get(':id/settlement')
  @RequirePermissions('exit:manage')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.settlements.get(id);
  }

  @Post(':id/settlement')
  @RequirePermissions('exit:manage')
  generate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.generate(id, currentUser.id);
  }

  @Post(':id/settlement/recalculate')
  @RequirePermissions('exit:manage')
  recalculate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.recalculate(id, currentUser.id);
  }

  @Post(':id/settlement/lines')
  @RequirePermissions('exit:manage')
  addLine(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: SettlementLineDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.addLine(id, dto, currentUser.id);
  }

  @Patch('settlement-lines/:lineId')
  @RequirePermissions('exit:manage')
  updateLine(
    @Param('lineId', ParseUUIDPipe) lineId: string,
    @Body() dto: UpdateSettlementLineDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.updateLine(lineId, dto, currentUser.id);
  }

  @Delete('settlement-lines/:lineId')
  @RequirePermissions('exit:manage')
  removeLine(
    @Param('lineId', ParseUUIDPipe) lineId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.removeLine(lineId, currentUser.id);
  }

  @Post(':id/settlement/approve')
  @RequirePermissions('exit:manage')
  approve(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.approve(id, currentUser.id);
  }

  @Post(':id/settlement/pay')
  @RequirePermissions('exit:manage')
  markPaid(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: MarkPaidDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.settlements.markPaid(id, dto.reference, currentUser.id);
  }
}
