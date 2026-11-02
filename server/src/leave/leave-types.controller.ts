import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { LeaveTypesService } from './leave-types.service';

@ApiTags('leave-types')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('leave-types')
export class LeaveTypesController {
  constructor(private readonly leaveTypesService: LeaveTypesService) {}

  @Get()
  @RequirePermissions('leave-types:read')
  list() {
    return this.leaveTypesService.list();
  }

  @Get(':id')
  @RequirePermissions('leave-types:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.leaveTypesService.get(id);
  }

  @Post()
  @RequirePermissions('leave-types:create')
  create(@Body() dto: CreateLeaveTypeDto) {
    return this.leaveTypesService.create(dto);
  }

  @Patch(':id')
  @RequirePermissions('leave-types:update')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateLeaveTypeDto,
  ) {
    return this.leaveTypesService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('leave-types:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.leaveTypesService.remove(id);
    return { message: 'Leave type deleted' };
  }
}
