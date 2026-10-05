export declare class CreateAssetCategoryDto {
    name: string;
    code: string;
    description?: string;
    isActive?: boolean;
}
declare const UpdateAssetCategoryDto_base: import("@nestjs/common").Type<Partial<CreateAssetCategoryDto>>;
export declare class UpdateAssetCategoryDto extends UpdateAssetCategoryDto_base {
}
export declare class CreateAssetLocationDto {
    name: string;
    address?: string;
    isActive?: boolean;
}
declare const UpdateAssetLocationDto_base: import("@nestjs/common").Type<Partial<CreateAssetLocationDto>>;
export declare class UpdateAssetLocationDto extends UpdateAssetLocationDto_base {
}
export declare class CreateAssetVendorDto {
    name: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    isActive?: boolean;
}
declare const UpdateAssetVendorDto_base: import("@nestjs/common").Type<Partial<CreateAssetVendorDto>>;
export declare class UpdateAssetVendorDto extends UpdateAssetVendorDto_base {
}
export {};
