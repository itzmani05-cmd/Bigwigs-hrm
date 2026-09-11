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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonalInfoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const upsert_personal_info_dto_1 = require("./dto/upsert-personal-info.dto");
const personal_info_service_1 = require("./personal-info.service");
let PersonalInfoController = class PersonalInfoController {
    personalInfoService;
    constructor(personalInfoService) {
        this.personalInfoService = personalInfoService;
    }
    get(employeeId) {
        return this.personalInfoService.get(employeeId);
    }
    upsert(employeeId, dto) {
        return this.personalInfoService.upsert(employeeId, dto);
    }
};
exports.PersonalInfoController = PersonalInfoController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-personal-info:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PersonalInfoController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-personal-info:update'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, upsert_personal_info_dto_1.UpsertPersonalInfoDto]),
    __metadata("design:returntype", void 0)
], PersonalInfoController.prototype, "upsert", null);
exports.PersonalInfoController = PersonalInfoController = __decorate([
    (0, swagger_1.ApiTags)('employee-personal-info'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('employees/:employeeId/personal-info'),
    __metadata("design:paramtypes", [personal_info_service_1.PersonalInfoService])
], PersonalInfoController);
//# sourceMappingURL=personal-info.controller.js.map