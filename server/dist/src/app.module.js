"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const throttler_1 = require("@nestjs/throttler");
const activity_module_1 = require("./activity/activity.module");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const assets_module_1 = require("./assets/assets.module");
const attendance_module_1 = require("./attendance/attendance.module");
const audit_module_1 = require("./audit/audit.module");
const auth_module_1 = require("./auth/auth.module");
const billing_module_1 = require("./billing/billing.module");
const boards_module_1 = require("./boards/boards.module");
const calendar_module_1 = require("./calendar/calendar.module");
const chat_module_1 = require("./chat/chat.module");
const env_validation_1 = require("./config/env.validation");
const employees_module_1 = require("./employees/employees.module");
const leave_module_1 = require("./leave/leave.module");
const organization_module_1 = require("./organization/organization.module");
const payroll_reports_module_1 = require("./payroll-reports/payroll-reports.module");
const prisma_module_1 = require("./prisma/prisma.module");
const projects_module_1 = require("./projects/projects.module");
const rbac_module_1 = require("./rbac/rbac.module");
const tasks_module_1 = require("./tasks/tasks.module");
const work_sessions_module_1 = require("./work-sessions/work-sessions.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validate: env_validation_1.validateEnv,
            }),
            throttler_1.ThrottlerModule.forRoot([
                {
                    name: 'default',
                    ttl: 60_000,
                    limit: 100,
                },
            ]),
            prisma_module_1.PrismaModule,
            audit_module_1.AuditModule,
            rbac_module_1.RbacModule,
            auth_module_1.AuthModule,
            employees_module_1.EmployeesModule,
            organization_module_1.OrganizationModule,
            leave_module_1.LeaveModule,
            calendar_module_1.CalendarModule,
            projects_module_1.ProjectsModule,
            boards_module_1.BoardsModule,
            tasks_module_1.TasksModule,
            attendance_module_1.AttendanceModule,
            work_sessions_module_1.WorkSessionsModule,
            activity_module_1.ActivityModule,
            payroll_reports_module_1.PayrollReportsModule,
            billing_module_1.BillingModule,
            assets_module_1.AssetsModule,
            chat_module_1.ChatModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map