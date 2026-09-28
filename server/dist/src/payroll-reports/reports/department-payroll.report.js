"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEPARTMENT_PAYROLL_CSV_COLUMNS = exports.DEPARTMENT_PAYROLL_SORT_FIELDS = void 0;
exports.generateDepartmentPayroll = generateDepartmentPayroll;
const common_1 = require("@nestjs/common");
const client_1 = require("../../../generated/prisma/client");
exports.DEPARTMENT_PAYROLL_SORT_FIELDS = [
    'departmentName',
    'employeeCount',
    'netSalary',
    'employerCost',
];
const SORT_COLUMN = {
    departmentName: client_1.Prisma.sql `department_name`,
    employeeCount: client_1.Prisma.sql `employee_count`,
    netSalary: client_1.Prisma.sql `net_salary`,
    employerCost: client_1.Prisma.sql `employer_cost`,
};
async function generateDepartmentPayroll(prisma, query) {
    if (!query.payrollRunId && !(query.payrollMonth && query.payrollYear)) {
        throw new common_1.BadRequestException('departmentId payroll requires payrollRunId, or both payrollMonth and payrollYear');
    }
    const page = query.page ?? 1;
    const limit = query.limit ?? 50;
    const conditions = [client_1.Prisma.sql `1=1`];
    if (query.payrollRunId) {
        conditions.push(client_1.Prisma.sql `pi.payroll_run_id = ${query.payrollRunId}::uuid`);
    }
    if (query.payrollMonth) {
        conditions.push(client_1.Prisma.sql `pr.payroll_month = ${query.payrollMonth}`);
    }
    if (query.payrollYear) {
        conditions.push(client_1.Prisma.sql `pr.payroll_year = ${query.payrollYear}`);
    }
    if (query.departmentId) {
        conditions.push(client_1.Prisma.sql `e.department_id = ${query.departmentId}::uuid`);
    }
    if (query.employmentType) {
        conditions.push(client_1.Prisma.sql `e.employment_type = ${query.employmentType}::"EmploymentType"`);
    }
    if (query.location) {
        conditions.push(client_1.Prisma.sql `e.work_location = ${query.location}`);
    }
    const whereSql = client_1.Prisma.join(conditions, ' AND ');
    const sortField = query.sortBy &&
        exports.DEPARTMENT_PAYROLL_SORT_FIELDS.includes(query.sortBy)
        ? query.sortBy
        : 'departmentName';
    if (query.sortBy && sortField !== query.sortBy) {
        throw new common_1.BadRequestException(`Invalid sortBy "${query.sortBy}". Allowed values: ${exports.DEPARTMENT_PAYROLL_SORT_FIELDS.join(', ')}`);
    }
    const sortDirection = query.sortOrder === 'desc' ? client_1.Prisma.sql `DESC` : client_1.Prisma.sql `ASC`;
    const orderColumn = SORT_COLUMN[sortField];
    const rows = await prisma.$queryRaw `
    SELECT
      d.id AS department_id,
      COALESCE(d.name, 'Unassigned') AS department_name,
      d.code AS department_code,
      COUNT(DISTINCT pi.employee_id)::int AS employee_count,
      COALESCE(SUM(pi.gross_earnings), 0) AS gross_earnings,
      COALESCE(SUM(pi.total_earnings), 0) AS total_earnings,
      COALESCE(SUM(pi.total_deductions), 0) AS total_deductions,
      COALESCE(SUM(pi.total_employer_contributions), 0) AS total_employer_contributions,
      COALESCE(SUM(pi.net_salary), 0) AS net_salary,
      COALESCE(SUM(pi.employer_cost), 0) AS employer_cost
    FROM payroll_items pi
    JOIN employees e ON e.id = pi.employee_id
    JOIN payroll_runs pr ON pr.id = pi.payroll_run_id
    LEFT JOIN departments d ON d.id = e.department_id
    WHERE ${whereSql}
    GROUP BY d.id, d.name, d.code
    ORDER BY ${orderColumn} ${sortDirection}
    LIMIT ${limit} OFFSET ${(page - 1) * limit}
  `;
    const totalRows = await prisma.$queryRaw `
    SELECT COUNT(*) AS count FROM (
      SELECT d.id
      FROM payroll_items pi
      JOIN employees e ON e.id = pi.employee_id
      JOIN payroll_runs pr ON pr.id = pi.payroll_run_id
      LEFT JOIN departments d ON d.id = e.department_id
      WHERE ${whereSql}
      GROUP BY d.id
    ) grouped
  `;
    const items = rows.map((row) => ({
        departmentId: row.department_id,
        department: row.department_name,
        departmentCode: row.department_code,
        employeeCount: Number(row.employee_count),
        grossEarnings: Number(row.gross_earnings),
        totalEarnings: Number(row.total_earnings),
        totalDeductions: Number(row.total_deductions),
        totalEmployerContributions: Number(row.total_employer_contributions),
        netSalary: Number(row.net_salary),
        employerCost: Number(row.employer_cost),
    }));
    const organizationTotal = items.reduce((acc, row) => ({
        employeeCount: acc.employeeCount + row.employeeCount,
        grossEarnings: acc.grossEarnings + row.grossEarnings,
        totalEarnings: acc.totalEarnings + row.totalEarnings,
        totalDeductions: acc.totalDeductions + row.totalDeductions,
        totalEmployerContributions: acc.totalEmployerContributions + row.totalEmployerContributions,
        netSalary: acc.netSalary + row.netSalary,
        employerCost: acc.employerCost + row.employerCost,
    }), {
        employeeCount: 0,
        grossEarnings: 0,
        totalEarnings: 0,
        totalDeductions: 0,
        totalEmployerContributions: 0,
        netSalary: 0,
        employerCost: 0,
    });
    return {
        items,
        total: Number(totalRows[0]?.count ?? 0),
        page,
        limit,
        summary: organizationTotal,
    };
}
exports.DEPARTMENT_PAYROLL_CSV_COLUMNS = [
    { header: 'Department', value: (r) => r.department ?? '' },
    { header: 'Department Code', value: (r) => r.departmentCode ?? '' },
    { header: 'Employee Count', value: (r) => r.employeeCount },
    { header: 'Gross Earnings', value: (r) => r.grossEarnings },
    { header: 'Total Earnings', value: (r) => r.totalEarnings },
    { header: 'Employee Deductions', value: (r) => r.totalDeductions },
    {
        header: 'Employer Contributions',
        value: (r) => r.totalEmployerContributions,
    },
    { header: 'Net Salary', value: (r) => r.netSalary },
    { header: 'Employer Cost', value: (r) => r.employerCost },
];
//# sourceMappingURL=department-payroll.report.js.map