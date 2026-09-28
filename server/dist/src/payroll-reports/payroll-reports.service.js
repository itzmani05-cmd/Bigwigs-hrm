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
exports.PayrollReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
const report_catalog_1 = require("./metadata/report-catalog");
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
const START_OF_CURRENT_MONTH = () => {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
};
let PayrollReportsService = class PayrollReportsService {
    prisma;
    access;
    rbacService;
    constructor(prisma, access, rbacService) {
        this.prisma = prisma;
        this.access = access;
        this.rbacService = rbacService;
    }
    async getReportTypes(userId) {
        const keys = await this.rbacService.getUserPermissionKeys(userId);
        return report_catalog_1.PAYROLL_REPORT_CATALOG.map((report) => ({
            id: report.id,
            name: report.name,
            description: report.description,
            category: report.category,
            supportedFormats: report.supportedFormats,
            permission: report.permission,
            permitted: keys.has(payroll_report_access_service_1.PAYROLL_REPORTS_READ_ALL_PERMISSION) ||
                (report.supportsSelfAccess &&
                    keys.has(payroll_report_access_service_1.PAYROLL_REPORTS_READ_PERMISSION)),
        }));
    }
    async getSummary(userId) {
        await this.access.assertElevated(userId);
        const startOfMonth = START_OF_CURRENT_MONTH();
        const [generatedThisMonth, mostUsed] = await Promise.all([
            this.prisma.auditLog.count({
                where: {
                    entityType: 'PayrollReport',
                    action: 'PAYROLL_REPORT_GENERATED',
                    createdAt: { gte: startOfMonth },
                },
            }),
            this.prisma.$queryRaw `
        SELECT metadata->>'reportType' AS report_type, COUNT(*) AS count
        FROM audit_logs
        WHERE entity_type = 'PayrollReport' AND action = 'PAYROLL_REPORT_GENERATED'
        GROUP BY metadata->>'reportType'
        ORDER BY count DESC
        LIMIT 1
      `,
        ]);
        return {
            totalReports: report_catalog_1.PAYROLL_REPORT_CATALOG.length,
            generatedThisMonth,
            scheduledReports: null,
            mostUsedReport: mostUsed[0]?.report_type ?? null,
        };
    }
    async generatePayslipReport(query, userId) {
        const { employeeId, isElevated } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, payslip_report_1.generatePayslipReport)(this.prisma, query, employeeId, isElevated);
    }
    async generateEmployeeSalarySummary(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, employee_salary_summary_report_1.generateEmployeeSalarySummary)(this.prisma, query, employeeId);
    }
    async generatePfReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, pf_report_1.generatePfReport)(this.prisma, query, employeeId);
    }
    async generateEsiReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, esi_report_1.generateEsiReport)(this.prisma, query, employeeId);
    }
    async generateProfessionalTaxReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, professional_tax_report_1.generateProfessionalTaxReport)(this.prisma, query, employeeId);
    }
    async generateTdsReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, tds_report_1.generateTdsReport)(this.prisma, query, employeeId);
    }
    async generateCtcReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, ctc_report_1.generateCtcReport)(this.prisma, query, employeeId);
    }
    async generateEmployeeLoanReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, employee_loan_report_1.generateEmployeeLoanReport)(this.prisma, query, employeeId);
    }
    async generateLeaveLopReport(query, userId) {
        const { employeeId } = await this.access.assertOwnOrElevated(userId, query.employeeId);
        return (0, leave_lop_report_1.generateLeaveLopReport)(this.prisma, query, employeeId);
    }
    async generatePayrollRegister(query, userId) {
        await this.access.assertElevated(userId);
        return (0, payroll_register_report_1.generatePayrollRegister)(this.prisma, query, null);
    }
    async generateDepartmentPayroll(query, userId) {
        await this.access.assertElevated(userId);
        return (0, department_payroll_report_1.generateDepartmentPayroll)(this.prisma, query);
    }
    async generateBankTransferReport(query, userId) {
        await this.access.assertElevated(userId);
        return (0, bank_transfer_report_1.generateBankTransferReport)(this.prisma, query);
    }
};
exports.PayrollReportsService = PayrollReportsService;
exports.PayrollReportsService = PayrollReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        payroll_report_access_service_1.PayrollReportAccessService,
        rbac_service_1.RbacService])
], PayrollReportsService);
//# sourceMappingURL=payroll-reports.service.js.map