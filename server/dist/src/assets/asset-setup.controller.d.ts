import { AssetSetupService } from './asset-setup.service';
import { CreateAssetCategoryDto, CreateAssetLocationDto, CreateAssetVendorDto, UpdateAssetCategoryDto, UpdateAssetLocationDto, UpdateAssetVendorDto } from './dto/asset-setup.dto';
export declare class AssetSetupController {
    private readonly setupService;
    constructor(setupService: AssetSetupService);
    listCategories(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        _count: {
            assets: number;
        };
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
    })[]>;
    createCategory(dto: CreateAssetCategoryDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
    }>;
    updateCategory(id: string, dto: UpdateAssetCategoryDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
    }>;
    removeCategory(id: string): Promise<{
        message: string;
    }>;
    listLocations(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        _count: {
            assets: number;
        };
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
    })[]>;
    createLocation(dto: CreateAssetLocationDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
    }>;
    updateLocation(id: string, dto: UpdateAssetLocationDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
    }>;
    removeLocation(id: string): Promise<{
        message: string;
    }>;
    listVendors(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        _count: {
            assets: number;
        };
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        contactEmail: string | null;
        contactPhone: string | null;
    })[]>;
    createVendor(dto: CreateAssetVendorDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        contactEmail: string | null;
        contactPhone: string | null;
    }>;
    updateVendor(id: string, dto: UpdateAssetVendorDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        contactEmail: string | null;
        contactPhone: string | null;
    }>;
    removeVendor(id: string): Promise<{
        message: string;
    }>;
}
