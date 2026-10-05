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
exports.UploadAssetDocumentDto = exports.ResolveMaintenanceDto = exports.StartMaintenanceDto = exports.ReturnAssetDto = exports.AssignAssetDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const client_1 = require("../../../generated/prisma/client");
const create_asset_dto_1 = require("./create-asset.dto");
class AssignAssetDto {
    employeeId;
    assignedDate;
    locationId;
    notes;
}
exports.AssignAssetDto = AssignAssetDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AssignAssetDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], AssignAssetDto.prototype, "assignedDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AssignAssetDto.prototype, "locationId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], AssignAssetDto.prototype, "notes", void 0);
class ReturnAssetDto {
    returnedDate;
    condition;
    notes;
}
exports.ReturnAssetDto = ReturnAssetDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ReturnAssetDto.prototype, "returnedDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.AssetCondition),
    __metadata("design:type", String)
], ReturnAssetDto.prototype, "condition", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], ReturnAssetDto.prototype, "notes", void 0);
class StartMaintenanceDto {
    issueDescription;
    vendorId;
}
exports.StartMaintenanceDto = StartMaintenanceDto;
__decorate([
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], StartMaintenanceDto.prototype, "issueDescription", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], StartMaintenanceDto.prototype, "vendorId", void 0);
class ResolveMaintenanceDto {
    serviceCost;
    resolutionNotes;
    condition;
}
exports.ResolveMaintenanceDto = ResolveMaintenanceDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ResolveMaintenanceDto.prototype, "serviceCost", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], ResolveMaintenanceDto.prototype, "resolutionNotes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.AssetCondition),
    __metadata("design:type", String)
], ResolveMaintenanceDto.prototype, "condition", void 0);
class UploadAssetDocumentDto {
    documentType;
}
exports.UploadAssetDocumentDto = UploadAssetDocumentDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UploadAssetDocumentDto.prototype, "documentType", void 0);
//# sourceMappingURL=asset-actions.dto.js.map