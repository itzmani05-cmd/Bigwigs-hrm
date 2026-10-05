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
exports.UpdateAssetVendorDto = exports.CreateAssetVendorDto = exports.UpdateAssetLocationDto = exports.CreateAssetLocationDto = exports.UpdateAssetCategoryDto = exports.CreateAssetCategoryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const create_asset_dto_1 = require("./create-asset.dto");
class CreateAssetCategoryDto {
    name;
    code;
    description;
    isActive;
}
exports.CreateAssetCategoryDto = CreateAssetCategoryDto;
__decorate([
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateAssetCategoryDto.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toUpperCase() : value),
    (0, class_validator_1.Matches)(/^[A-Z0-9]{2,10}$/, {
        message: 'code must be 2-10 letters or digits',
    }),
    __metadata("design:type", String)
], CreateAssetCategoryDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAssetCategoryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateAssetCategoryDto.prototype, "isActive", void 0);
class UpdateAssetCategoryDto extends (0, swagger_1.PartialType)(CreateAssetCategoryDto) {
}
exports.UpdateAssetCategoryDto = UpdateAssetCategoryDto;
class CreateAssetLocationDto {
    name;
    address;
    isActive;
}
exports.CreateAssetLocationDto = CreateAssetLocationDto;
__decorate([
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateAssetLocationDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAssetLocationDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateAssetLocationDto.prototype, "isActive", void 0);
class UpdateAssetLocationDto extends (0, swagger_1.PartialType)(CreateAssetLocationDto) {
}
exports.UpdateAssetLocationDto = UpdateAssetLocationDto;
class CreateAssetVendorDto {
    name;
    contactEmail;
    contactPhone;
    address;
    isActive;
}
exports.CreateAssetVendorDto = CreateAssetVendorDto;
__decorate([
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateAssetVendorDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateAssetVendorDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(30),
    __metadata("design:type", String)
], CreateAssetVendorDto.prototype, "contactPhone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAssetVendorDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateAssetVendorDto.prototype, "isActive", void 0);
class UpdateAssetVendorDto extends (0, swagger_1.PartialType)(CreateAssetVendorDto) {
}
exports.UpdateAssetVendorDto = UpdateAssetVendorDto;
//# sourceMappingURL=asset-setup.dto.js.map