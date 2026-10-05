"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetSetupService = void 0;
const common_1 = require("@nestjs/common");
const prisma_errors_1 = require("../common/prisma-errors");
const prisma_service_1 = require("../prisma/prisma.service");
const asset_util_1 = require("./asset.util");
let AssetSetupService = class AssetSetupService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    listCategories() {
        return this.prisma.assetCategory.findMany({
            orderBy: { name: 'asc' },
            include: { _count: { select: { assets: true } } },
        });
    }
    async createCategory(dto) {
        try {
            return await this.prisma.assetCategory.create({ data: dto });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A category with this name or code exists');
        }
    }
    async updateCategory(id, dto) {
        await this.assertFound(this.prisma.assetCategory, id, 'Category');
        try {
            return await this.prisma.assetCategory.update({
                where: { id },
                data: dto,
            });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A category with this name or code exists');
        }
    }
    async removeCategory(id) {
        await this.assertFound(this.prisma.assetCategory, id, 'Category');
        try {
            await this.prisma.assetCategory.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'category');
        }
    }
    listLocations() {
        return this.prisma.assetLocation.findMany({
            orderBy: { name: 'asc' },
            include: { _count: { select: { assets: true } } },
        });
    }
    async createLocation(dto) {
        try {
            return await this.prisma.assetLocation.create({ data: dto });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A location with this name exists');
        }
    }
    async updateLocation(id, dto) {
        await this.assertFound(this.prisma.assetLocation, id, 'Location');
        try {
            return await this.prisma.assetLocation.update({
                where: { id },
                data: dto,
            });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A location with this name exists');
        }
    }
    async removeLocation(id) {
        await this.assertFound(this.prisma.assetLocation, id, 'Location');
        try {
            await this.prisma.assetLocation.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'location');
        }
    }
    listVendors() {
        return this.prisma.assetVendor.findMany({
            orderBy: { name: 'asc' },
            include: { _count: { select: { assets: true } } },
        });
    }
    async createVendor(dto) {
        try {
            return await this.prisma.assetVendor.create({ data: dto });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A vendor with this name exists');
        }
    }
    async updateVendor(id, dto) {
        await this.assertFound(this.prisma.assetVendor, id, 'Vendor');
        try {
            return await this.prisma.assetVendor.update({ where: { id }, data: dto });
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, 'A vendor with this name exists');
        }
    }
    async removeVendor(id) {
        await this.assertFound(this.prisma.assetVendor, id, 'Vendor');
        try {
            await this.prisma.assetVendor.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'vendor');
        }
    }
    async assertFound(delegate, id, label) {
        const found = await delegate.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!found)
            throw (0, asset_util_1.notFound)(label);
    }
};
exports.AssetSetupService = AssetSetupService;
exports.AssetSetupService = AssetSetupService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AssetSetupService);
//# sourceMappingURL=asset-setup.service.js.map