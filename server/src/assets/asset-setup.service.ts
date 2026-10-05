import { Injectable } from '@nestjs/common';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import { notFound, rethrowIfDuplicate } from './asset.util';
import type {
  CreateAssetCategoryDto,
  CreateAssetLocationDto,
  CreateAssetVendorDto,
  UpdateAssetCategoryDto,
  UpdateAssetLocationDto,
  UpdateAssetVendorDto,
} from './dto/asset-setup.dto';

/** Lookup lists for the asset register: categories, locations, vendors. */
@Injectable()
export class AssetSetupService {
  constructor(private readonly prisma: PrismaService) {}

  listCategories() {
    return this.prisma.assetCategory.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { assets: true } } },
    });
  }

  async createCategory(dto: CreateAssetCategoryDto) {
    try {
      return await this.prisma.assetCategory.create({ data: dto });
    } catch (error) {
      return rethrowIfDuplicate(
        error,
        'A category with this name or code exists',
      );
    }
  }

  async updateCategory(id: string, dto: UpdateAssetCategoryDto) {
    await this.assertFound(this.prisma.assetCategory, id, 'Category');
    try {
      return await this.prisma.assetCategory.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      return rethrowIfDuplicate(
        error,
        'A category with this name or code exists',
      );
    }
  }

  async removeCategory(id: string) {
    await this.assertFound(this.prisma.assetCategory, id, 'Category');
    try {
      await this.prisma.assetCategory.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'category');
    }
  }

  listLocations() {
    return this.prisma.assetLocation.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { assets: true } } },
    });
  }

  async createLocation(dto: CreateAssetLocationDto) {
    try {
      return await this.prisma.assetLocation.create({ data: dto });
    } catch (error) {
      return rethrowIfDuplicate(error, 'A location with this name exists');
    }
  }

  async updateLocation(id: string, dto: UpdateAssetLocationDto) {
    await this.assertFound(this.prisma.assetLocation, id, 'Location');
    try {
      return await this.prisma.assetLocation.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      return rethrowIfDuplicate(error, 'A location with this name exists');
    }
  }

  async removeLocation(id: string) {
    await this.assertFound(this.prisma.assetLocation, id, 'Location');
    try {
      await this.prisma.assetLocation.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'location');
    }
  }

  listVendors() {
    return this.prisma.assetVendor.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { assets: true } } },
    });
  }

  async createVendor(dto: CreateAssetVendorDto) {
    try {
      return await this.prisma.assetVendor.create({ data: dto });
    } catch (error) {
      return rethrowIfDuplicate(error, 'A vendor with this name exists');
    }
  }

  async updateVendor(id: string, dto: UpdateAssetVendorDto) {
    await this.assertFound(this.prisma.assetVendor, id, 'Vendor');
    try {
      return await this.prisma.assetVendor.update({ where: { id }, data: dto });
    } catch (error) {
      return rethrowIfDuplicate(error, 'A vendor with this name exists');
    }
  }

  async removeVendor(id: string) {
    await this.assertFound(this.prisma.assetVendor, id, 'Vendor');
    try {
      await this.prisma.assetVendor.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'vendor');
    }
  }

  private async assertFound(
    delegate: {
      findUnique(args: {
        where: { id: string };
        select: { id: true };
      }): Promise<{ id: string } | null>;
    },
    id: string,
    label: string,
  ) {
    const found = await delegate.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!found) throw notFound(label);
  }
}
