"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationModule = void 0;
const common_1 = require("@nestjs/common");
const departments_controller_1 = require("./departments.controller");
const departments_service_1 = require("./departments.service");
const designations_controller_1 = require("./designations.controller");
const designations_service_1 = require("./designations.service");
const shifts_controller_1 = require("./shifts.controller");
const shifts_service_1 = require("./shifts.service");
const teams_controller_1 = require("./teams.controller");
const teams_service_1 = require("./teams.service");
let OrganizationModule = class OrganizationModule {
};
exports.OrganizationModule = OrganizationModule;
exports.OrganizationModule = OrganizationModule = __decorate([
    (0, common_1.Module)({
        controllers: [
            departments_controller_1.DepartmentsController,
            designations_controller_1.DesignationsController,
            teams_controller_1.TeamsController,
            shifts_controller_1.ShiftsController,
        ],
        providers: [
            departments_service_1.DepartmentsService,
            designations_service_1.DesignationsService,
            teams_service_1.TeamsService,
            shifts_service_1.ShiftsService,
        ],
        exports: [
            departments_service_1.DepartmentsService,
            designations_service_1.DesignationsService,
            teams_service_1.TeamsService,
            shifts_service_1.ShiftsService,
        ],
    })
], OrganizationModule);
//# sourceMappingURL=organization.module.js.map