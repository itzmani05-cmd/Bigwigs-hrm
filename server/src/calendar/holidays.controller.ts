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
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { ListCalendarItemsDto } from './dto/calendar-query.dto';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { HolidaysService } from './holidays.service';

@ApiTags('holidays')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('holidays')
export class HolidaysController {
  constructor(private readonly holidaysService: HolidaysService) {}

  @Get()
  @RequirePermissions('holidays:read')
  list(@Query() query: ListCalendarItemsDto) {
    return this.holidaysService.list(query);
  }

  @Post()
  @RequirePermissions('holidays:create')
  create(@Body() dto: CreateHolidayDto, @CurrentUser() currentUser: User) {
    return this.holidaysService.create(dto, currentUser.id);
  }

  @Patch(':id')
  @RequirePermissions('holidays:update')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateHolidayDto,
  ) {
    return this.holidaysService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('holidays:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.holidaysService.remove(id);
    return { message: 'Holiday deleted' };
  }
}
