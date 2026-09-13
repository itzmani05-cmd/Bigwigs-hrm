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
exports.CalendarController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const calendar_pdf_service_1 = require("./calendar-pdf.service");
const calendar_service_1 = require("./calendar.service");
const calendar_download_query_dto_1 = require("./dto/calendar-download-query.dto");
const calendar_query_dto_1 = require("./dto/calendar-query.dto");
const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];
let CalendarController = class CalendarController {
    calendarService;
    calendarPdfService;
    constructor(calendarService, calendarPdfService) {
        this.calendarService = calendarService;
        this.calendarPdfService = calendarPdfService;
    }
    getCombined(query) {
        return this.calendarService.getCombined(query);
    }
    getForEmployee(employeeId, query) {
        return this.calendarService.getForEmployee(employeeId, query);
    }
    async downloadMonth(query, res) {
        const month = query.month ?? new Date().getMonth() + 1;
        const buffer = await this.calendarPdfService.generateMonthPdf(query.year, month);
        const fileName = `${MONTH_NAMES[month - 1]}_${query.year}_Calendar.pdf`;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.send(buffer);
    }
    async downloadYear(query, res) {
        const buffer = await this.calendarPdfService.generateYearPdf(query.year);
        const fileName = `Calendar_${query.year}.pdf`;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.send(buffer);
    }
};
exports.CalendarController = CalendarController;
__decorate([
    (0, common_1.Get)('calendar'),
    (0, require_permissions_decorator_1.RequirePermissions)('calendar:read'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [calendar_query_dto_1.CalendarQueryDto]),
    __metadata("design:returntype", void 0)
], CalendarController.prototype, "getCombined", null);
__decorate([
    (0, common_1.Get)('employees/:employeeId/calendar'),
    (0, require_permissions_decorator_1.RequirePermissions)('calendar:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, calendar_query_dto_1.CalendarQueryDto]),
    __metadata("design:returntype", void 0)
], CalendarController.prototype, "getForEmployee", null);
__decorate([
    (0, common_1.Get)('calendar/download/month'),
    (0, require_permissions_decorator_1.RequirePermissions)('calendar:download'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [calendar_download_query_dto_1.CalendarDownloadQueryDto, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "downloadMonth", null);
__decorate([
    (0, common_1.Get)('calendar/download/year'),
    (0, require_permissions_decorator_1.RequirePermissions)('calendar:download'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [calendar_download_query_dto_1.CalendarDownloadQueryDto, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "downloadYear", null);
exports.CalendarController = CalendarController = __decorate([
    (0, swagger_1.ApiTags)('calendar'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [calendar_service_1.CalendarService,
        calendar_pdf_service_1.CalendarPdfService])
], CalendarController);
//# sourceMappingURL=calendar.controller.js.map