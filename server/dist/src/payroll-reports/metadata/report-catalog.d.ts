export type ReportCategory = 'PAYROLL' | 'STATUTORY' | 'FINANCE';
export interface PayrollReportMetadata {
    id: string;
    name: string;
    description: string;
    category: ReportCategory;
    supportedFormats: Array<'JSON' | 'CSV'>;
    permission: string;
    supportsSelfAccess: boolean;
}
export declare const PAYROLL_REPORT_CATALOG: readonly PayrollReportMetadata[];
export declare function findReportMetadata(id: string): PayrollReportMetadata | undefined;
