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
exports.PayrollReportsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const query_payroll_report_dto_1 = require("./dto/query-payroll-report.dto");
const payroll_reports_service_1 = require("./payroll-reports.service");
const payroll_report_access_service_1 = require("./payroll-report-access.service");
const bank_transfer_report_1 = require("./reports/bank-transfer.report");
const ctc_report_1 = require("./reports/ctc.report");
const department_payroll_report_1 = require("./reports/department-payroll.report");
const employee_loan_report_1 = require("./reports/employee-loan.report");
const employee_salary_summary_report_1 = require("./reports/employee-salary-summary.report");
const esi_report_1 = require("./reports/esi.report");
const leave_lop_report_1 = require("./reports/leave-lop.report");
const payroll_register_report_1 = require("./reports/payroll-register.report");
const payslip_report_1 = require("./reports/payslip.report");
const pf_report_1 = require("./reports/pf.report");
const professional_tax_report_1 = require("./reports/professional-tax.report");
const tds_report_1 = require("./reports/tds.report");
const csv_util_1 = require("./util/csv.util");
const format_util_1 = require("./util/format.util");
let PayrollReportsController = class PayrollReportsController {
    reportsService;
    auditService;
    constructor(reportsService, auditService) {
        this.reportsService = reportsService;
        this.auditService = auditService;
    }
    getTypes(currentUser) {
        return this.reportsService.getReportTypes(currentUser.id);
    }
    getSummary(currentUser) {
        return this.reportsService.getSummary(currentUser.id);
    }
    async payrollRegister(query, currentUser, res) {
        await this.run('payroll-register', query, currentUser, res, () => this.reportsService.generatePayrollRegister(query, currentUser.id), payroll_register_report_1.PAYROLL_REGISTER_CSV_COLUMNS);
    }
    async payslips(query, currentUser, res) {
        await this.run('payslips', query, currentUser, res, () => this.reportsService.generatePayslipReport(query, currentUser.id), payslip_report_1.PAYSLIP_CSV_COLUMNS);
    }
    async employeeSalarySummary(query, currentUser, res) {
        await this.run('employee-salary-summary', query, currentUser, res, () => this.reportsService.generateEmployeeSalarySummary(query, currentUser.id), employee_salary_summary_report_1.EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS);
    }
    async departmentPayroll(query, currentUser, res) {
        await this.run('department-payroll', query, currentUser, res, () => this.reportsService.generateDepartmentPayroll(query, currentUser.id), department_payroll_report_1.DEPARTMENT_PAYROLL_CSV_COLUMNS);
    }
    async bankTransfer(query, currentUser, res) {
        await this.run('bank-transfer', query, currentUser, res, () => this.reportsService.generateBankTransferReport(query, currentUser.id), bank_transfer_report_1.BANK_TRANSFER_CSV_COLUMNS);
    }
    async pf(query, currentUser, res) {
        await this.run('pf', query, currentUser, res, () => this.reportsService.generatePfReport(query, currentUser.id), pf_report_1.PF_REPORT_CSV_COLUMNS);
    }
    async esi(query, currentUser, res) {
        await this.run('esi', query, currentUser, res, () => this.reportsService.generateEsiReport(query, currentUser.id), esi_report_1.ESI_REPORT_CSV_COLUMNS);
    }
    async professionalTax(query, currentUser, res) {
        await this.run('professional-tax', query, currentUser, res, () => this.reportsService.generateProfessionalTaxReport(query, currentUser.id), professional_tax_report_1.PROFESSIONAL_TAX_CSV_COLUMNS);
    }
    async tds(query, currentUser, res) {
        await this.run('tds', query, currentUser, res, () => this.reportsService.generateTdsReport(query, currentUser.id), tds_report_1.TDS_CSV_COLUMNS);
    }
    async ctc(query, currentUser, res) {
        await this.run('ctc', query, currentUser, res, () => this.reportsService.generateCtcReport(query, currentUser.id), ctc_report_1.CTC_CSV_COLUMNS);
    }
    async employeeLoans(query, currentUser, res) {
        await this.run('employee-loans', query, currentUser, res, () => this.reportsService.generateEmployeeLoanReport(query, currentUser.id), employee_loan_report_1.EMPLOYEE_LOAN_CSV_COLUMNS);
    }
    async leaveLop(query, currentUser, res) {
        await this.run('leave-lop', query, currentUser, res, () => this.reportsService.generateLeaveLopReport(query, currentUser.id), leave_lop_report_1.LEAVE_LOP_CSV_COLUMNS);
    }
    async run(reportId, query, currentUser, res, generate, csvColumns) {
        try {
            const result = await generate();
            await this.auditService.log({
                actorId: currentUser.id,
                action: 'PAYROLL_REPORT_GENERATED',
                entityType: 'PayrollReport',
                metadata: {
                    reportType: reportId,
                    filters: this.serializableFilters(query),
                    format: query.format ?? 'json',
                    success: true,
                },
            });
            if (query.format === 'csv') {
                const csv = (0, csv_util_1.toCsv)(result.items, csvColumns);
                res.setHeader('Content-Type', 'text/csv; charset=utf-8');
                res.setHeader('Content-Disposition', `attachment; filename="${(0, format_util_1.reportFileName)(reportId, 'csv')}"`);
                res.send(csv);
                return;
            }
            res.json(result);
        }
        catch (error) {
            await this.auditService.log({
                actorId: currentUser.id,
                action: 'PAYROLL_REPORT_GENERATED',
                entityType: 'PayrollReport',
                metadata: {
                    reportType: reportId,
                    filters: this.serializableFilters(query),
                    format: query.format ?? 'json',
                    success: false,
                },
            });
            throw error;
        }
    }
    serializableFilters(query) {
        const { format, ...filters } = query;
        void format;
        return filters;
    }
};
exports.PayrollReportsController = PayrollReportsController;
__decorate([
    (0, common_1.Get)('types'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PayrollReportsController.prototype, "getTypes", null);
__decorate([
    (0, common_1.Get)('summary'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_ALL_PERMISSION),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PayrollReportsController.prototype, "getSummary", null);
__decorate([
    (0, common_1.Get)('payroll-register'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_ALL_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "payrollRegister", null);
__decorate([
    (0, common_1.Get)('payslips'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "payslips", null);
__decorate([
    (0, common_1.Get)('employee-salary-summary'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "employeeSalarySummary", null);
__decorate([
    (0, common_1.Get)('department-payroll'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_ALL_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "departmentPayroll", null);
__decorate([
    (0, common_1.Get)('bank-transfer'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_ALL_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "bankTransfer", null);
__decorate([
    (0, common_1.Get)('pf'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "pf", null);
__decorate([
    (0, common_1.Get)('esi'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "esi", null);
__decorate([
    (0, common_1.Get)('professional-tax'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "professionalTax", null);
__decorate([
    (0, common_1.Get)('tds'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "tds", null);
__decorate([
    (0, common_1.Get)('ctc'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "ctc", null);
__decorate([
    (0, common_1.Get)('employee-loans'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "employeeLoans", null);
__decorate([
    (0, common_1.Get)('leave-lop'),
    (0, require_permissions_decorator_1.RequirePermissions)(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payroll_report_dto_1.QueryPayrollReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], PayrollReportsController.prototype, "leaveLop", null);
exports.PayrollReportsController = PayrollReportsController = __decorate([
    (0, swagger_1.ApiTags)('payroll-reports'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('payroll/reports'),
    __metadata("design:paramtypes", [payroll_reports_service_1.PayrollReportsService,
        audit_service_1.AuditService])
], PayrollReportsController);
//# sourceMappingURL=payroll-reports.controller.js.map