import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const BANK_TRANSFER_SORT_FIELDS: readonly ["employeeCode", "amount"];
export declare function generateBankTransferReport(prisma: PrismaService, query: QueryPayrollReportDto): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        payrollRunId: string;
        payrollMonth: number;
        payrollYear: number;
        bankAccountLast4: string | null;
        amount: number;
        paymentMethod: import("../../../generated/prisma/enums").PayrollPaymentMethod;
        transactionReference: string | null;
        paymentStatus: import("../../../generated/prisma/enums").PayrollPaymentStatus;
    }[];
    total: number;
    page: number;
    limit: number;
    summary: {
        totalAmount: number;
        recordCount: number;
    };
}>;
export type BankTransferRow = Awaited<ReturnType<typeof generateBankTransferReport>>['items'][number];
export declare const BANK_TRANSFER_CSV_COLUMNS: {
    header: string;
    value: (row: BankTransferRow) => string | number;
}[];
