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
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AssetSetupService } from './asset-setup.service';
import {
  CreateAssetCategoryDto,
  CreateAssetLocationDto,
  CreateAssetVendorDto,
  UpdateAssetCategoryDto,
  UpdateAssetLocationDto,
  UpdateAssetVendorDto,
} from './dto/asset-setup.dto';

@ApiTags('asset-setup')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class AssetSetupController {
  constructor(private readonly setupService: AssetSetupService) {}

  @Get('asset-categories')
  @RequirePermissions('assets:read')
  listCategories() {
    return this.setupService.listCategories();
  }

  @Post('asset-categories')
  @RequirePermissions('asset-setup:manage')
  createCategory(@Body() dto: CreateAssetCategoryDto) {
    return this.setupService.createCategory(dto);
  }

  @Patch('asset-categories/:id')
  @RequirePermissions('asset-setup:manage')
  updateCategory(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAssetCategoryDto,
  ) {
    return this.setupService.updateCategory(id, dto);
  }

  @Delete('asset-categories/:id')
  @RequirePermissions('asset-setup:manage')
  async removeCategory(@Param('id', ParseUUIDPipe) id: string) {
    await this.setupService.removeCategory(id);
    return { message: 'Category deleted' };
  }

  @Get('asset-locations')
  @RequirePermissions('assets:read')
  listLocations() {
    return this.setupService.listLocations();
  }

  @Post('asset-locations')
  @RequirePermissions('asset-setup:manage')
  createLocation(@Body() dto: CreateAssetLocationDto) {
    return this.setupService.createLocation(dto);
  }

  @Patch('asset-locations/:id')
  @RequirePermissions('asset-setup:manage')
  updateLocation(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAssetLocationDto,
  ) {
    return this.setupService.updateLocation(id, dto);
  }

  @Delete('asset-locations/:id')
  @RequirePermissions('asset-setup:manage')
  async removeLocation(@Param('id', ParseUUIDPipe) id: string) {
    await this.setupService.removeLocation(id);
    return { message: 'Location deleted' };
  }

  @Get('asset-vendors')
  @RequirePermissions('assets:read')
  listVendors() {
    return this.setupService.listVendors();
  }

  @Post('asset-vendors')
  @RequirePermissions('asset-setup:manage')
  createVendor(@Body() dto: CreateAssetVendorDto) {
    return this.setupService.createVendor(dto);
  }

  @Patch('asset-vendors/:id')
  @RequirePermissions('asset-setup:manage')
  updateVendor(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAssetVendorDto,
  ) {
    return this.setupService.updateVendor(id, dto);
  }

  @Delete('asset-vendors/:id')
  @RequirePermissions('asset-setup:manage')
  async removeVendor(@Param('id', ParseUUIDPipe) id: string) {
    await this.setupService.removeVendor(id);
    return { message: 'Vendor deleted' };
  }
}
