"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkSessionsModule = void 0;
const common_1 = require("@nestjs/common");
const attendance_module_1 = require("../attendance/attendance.module");
const attendance_sessions_controller_1 = require("./attendance-sessions.controller");
const work_sessions_controller_1 = require("./work-sessions.controller");
const work_sessions_service_1 = require("./work-sessions.service");
let WorkSessionsModule = class WorkSessionsModule {
};
exports.WorkSessionsModule = WorkSessionsModule;
exports.WorkSessionsModule = WorkSessionsModule = __decorate([
    (0, common_1.Module)({
        imports: [attendance_module_1.AttendanceModule],
        controllers: [attendance_sessions_controller_1.AttendanceSessionsController, work_sessions_controller_1.WorkSessionsController],
        providers: [work_sessions_service_1.WorkSessionsService],
        exports: [work_sessions_service_1.WorkSessionsService],
    })
], WorkSessionsModule);
//# sourceMappingURL=work-sessions.module.js.map