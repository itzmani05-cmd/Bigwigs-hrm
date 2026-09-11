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
exports.EmergencyContactsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_emergency_contact_dto_1 = require("./dto/create-emergency-contact.dto");
const update_emergency_contact_dto_1 = require("./dto/update-emergency-contact.dto");
const emergency_contacts_service_1 = require("./emergency-contacts.service");
let EmergencyContactsController = class EmergencyContactsController {
    emergencyContactsService;
    constructor(emergencyContactsService) {
        this.emergencyContactsService = emergencyContactsService;
    }
    list(employeeId) {
        return this.emergencyContactsService.list(employeeId);
    }
    create(employeeId, dto) {
        return this.emergencyContactsService.create(employeeId, dto);
    }
    update(employeeId, contactId, dto) {
        return this.emergencyContactsService.update(employeeId, contactId, dto);
    }
    async remove(employeeId, contactId) {
        await this.emergencyContactsService.remove(employeeId, contactId);
        return { message: 'Emergency contact deleted' };
    }
};
exports.EmergencyContactsController = EmergencyContactsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-emergency-contacts:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EmergencyContactsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-emergency-contacts:create'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_emergency_contact_dto_1.CreateEmergencyContactDto]),
    __metadata("design:returntype", void 0)
], EmergencyContactsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':contactId'),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-emergency-contacts:update'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Param)('contactId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_emergency_contact_dto_1.UpdateEmergencyContactDto]),
    __metadata("design:returntype", void 0)
], EmergencyContactsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':contactId'),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-emergency-contacts:delete'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Param)('contactId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], EmergencyContactsController.prototype, "remove", null);
exports.EmergencyContactsController = EmergencyContactsController = __decorate([
    (0, swagger_1.ApiTags)('employee-emergency-contacts'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('employees/:employeeId/emergency-contacts'),
    __metadata("design:paramtypes", [emergency_contacts_service_1.EmergencyContactsService])
], EmergencyContactsController);
//# sourceMappingURL=emergency-contacts.controller.js.map