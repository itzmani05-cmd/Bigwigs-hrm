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
import { CreateDesignationDto } from './dto/create-designation.dto';
import { UpdateDesignationDto } from './dto/update-designation.dto';
import { DesignationsService } from './designations.service';

@ApiTags('designations')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('designations')
export class DesignationsController {
  constructor(private readonly designationsService: DesignationsService) {}

  @Get()
  @RequirePermissions('designations:read')
  list() {
    return this.designationsService.list();
  }

  @Get(':id')
  @RequirePermissions('designations:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.designationsService.get(id);
  }

  @Post()
  @RequirePermissions('designations:create')
  create(@Body() dto: CreateDesignationDto) {
    return this.designationsService.create(dto);
  }

  @Patch(':id')
  @RequirePermissions('designations:update')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateDesignationDto,
  ) {
    return this.designationsService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('designations:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.designationsService.remove(id);
    return { message: 'Designation deleted' };
  }
}
