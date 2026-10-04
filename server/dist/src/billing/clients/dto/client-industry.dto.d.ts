export declare class CreateClientIndustryDto {
    name: string;
    label?: string;
    isActive?: boolean;
}
declare const UpdateClientIndustryDto_base: import("@nestjs/common").Type<Partial<CreateClientIndustryDto>>;
export declare class UpdateClientIndustryDto extends UpdateClientIndustryDto_base {
}
export {};
