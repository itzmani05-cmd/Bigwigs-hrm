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
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { ShiftsService } from './shifts.service';

@ApiTags('shifts')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('shifts')
export class ShiftsController {
  constructor(private readonly shiftsService: ShiftsService) {}

  @Get()
  @RequirePermissions('shifts:read')
  list() {
    return this.shiftsService.list();
  }

  @Get(':id')
  @RequirePermissions('shifts:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.shiftsService.get(id);
  }

  @Post()
  @RequirePermissions('shifts:create')
  create(@Body() dto: CreateShiftDto) {
    return this.shiftsService.create(dto);
  }

  @Patch(':id')
  @RequirePermissions('shifts:update')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateShiftDto) {
    return this.shiftsService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('shifts:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.shiftsService.remove(id);
    return { message: 'Shift deleted' };
  }
}
