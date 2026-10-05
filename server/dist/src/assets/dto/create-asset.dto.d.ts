import { AssetCondition } from '../../../generated/prisma/client';
export declare const trim: ({ value }: {
    value: unknown;
}) => unknown;
export declare class CreateAssetDto {
    assetTag?: string;
    name: string;
    categoryId: string;
    brand?: string;
    model?: string;
    serialNumber?: string;
    specification?: string;
    condition?: AssetCondition;
    purchaseDate?: string;
    purchaseCost?: number;
    purchaseVendorId?: string;
    warrantyExpiresAt?: string;
    currentLocationId?: string;
}
