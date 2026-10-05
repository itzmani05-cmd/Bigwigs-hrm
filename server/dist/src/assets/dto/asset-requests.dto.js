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
exports.ReviewAssetRequestDto = exports.QueryAssetRequestsDto = exports.CreateAssetRequestDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const client_1 = require("../../../generated/prisma/client");
const pagination_query_dto_1 = require("../../common/dto/pagination-query.dto");
const create_asset_dto_1 = require("./create-asset.dto");
class CreateAssetRequestDto {
    requestType;
    assetId;
    categoryId;
    reason;
    urgency;
}
exports.CreateAssetRequestDto = CreateAssetRequestDto;
__decorate([
    (0, class_validator_1.IsEnum)(client_1.AssetRequestType),
    __metadata("design:type", String)
], CreateAssetRequestDto.prototype, "requestType", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((dto) => dto.requestType !== 'NEW_ASSET'),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAssetRequestDto.prototype, "assetId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((dto) => dto.requestType === 'NEW_ASSET'),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAssetRequestDto.prototype, "categoryId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateAssetRequestDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.Priority),
    __metadata("design:type", String)
], CreateAssetRequestDto.prototype, "urgency", void 0);
class QueryAssetRequestsDto extends pagination_query_dto_1.PaginationQueryDto {
    status;
    requestType;
}
exports.QueryAssetRequestsDto = QueryAssetRequestsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.AssetRequestStatus),
    __metadata("design:type", String)
], QueryAssetRequestsDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.AssetRequestType),
    __metadata("design:type", String)
], QueryAssetRequestsDto.prototype, "requestType", void 0);
class ReviewAssetRequestDto {
    comments;
}
exports.ReviewAssetRequestDto = ReviewAssetRequestDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_asset_dto_1.trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], ReviewAssetRequestDto.prototype, "comments", void 0);
//# sourceMappingURL=asset-requests.dto.js.map