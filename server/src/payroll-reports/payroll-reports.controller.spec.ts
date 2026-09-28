import { PayrollReportsController } from './payroll-reports.controller';

describe('PayrollReportsController', () => {
  const generatePayslipReport = jest.fn();
  const reportsService = { generatePayslipReport } as any;

  const log = jest.fn().mockResolvedValue(undefined);
  const auditService = { log } as any;

  const currentUser = { id: 'user-1' } as any;

  function mockResponse() {
    return {
      setHeader: jest.fn(),
      send: jest.fn(),
      json: jest.fn(),
    } as any;
  }

  let controller: PayrollReportsController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new PayrollReportsController(reportsService, auditService);
  });

  it('returns JSON and logs a successful audit entry when format is json (default)', async () => {
    const payload = {
      items: [{ employeeCode: 'E001' }],
      total: 1,
      page: 1,
      limit: 20,
    };
    generatePayslipReport.mockResolvedValue(payload);
    const res = mockResponse();

    await controller.payslips({ format: 'json' } as any, currentUser, res);

    expect(res.json).toHaveBeenCalledWith(payload);
    expect(res.send).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledWith(
      expect.objectContaining({
        actorId: 'user-1',
        action: 'PAYROLL_REPORT_GENERATED',
        entityType: 'PayrollReport',
        metadata: expect.objectContaining({
          reportType: 'payslips',
          success: true,
        }),
      }),
    );
  });

  it('renders CSV with attachment headers and never writes report row data into the audit log', async () => {
    const payload = {
      items: [
        {
          employeeId: 'emp-1',
          employeeCode: 'E001',
          employeeName: 'Asha Rao',
          department: null,
          designation: null,
          payPeriod: { payrollMonth: 3, payrollYear: 2026 },
          payslip: null,
          grossEarnings: 50000,
          totalDeductions: 6000,
          netSalary: 44000,
          totalEmployerContributions: 4000,
          monthlyCtc: 58000,
          lop: { days: 0, amount: 0 },
        },
      ],
      total: 1,
      page: 1,
      limit: 20,
    };
    generatePayslipReport.mockResolvedValue(payload);
    const res = mockResponse();

    await controller.payslips({ format: 'csv' } as any, currentUser, res);

    expect(res.setHeader).toHaveBeenCalledWith(
      'Content-Type',
      'text/csv; charset=utf-8',
    );
    expect(res.setHeader).toHaveBeenCalledWith(
      'Content-Disposition',
      expect.stringContaining('attachment; filename="payslips-'),
    );
    expect(res.send).toHaveBeenCalledWith(expect.stringContaining('E001'));
    expect(res.json).not.toHaveBeenCalled();

    const loggedMetadata = log.mock.calls[0][0].metadata;
    expect(JSON.stringify(loggedMetadata)).not.toContain('50000');
  });

  it('logs a failed audit entry and rethrows when the report generator throws', async () => {
    const error = new Error('boom');
    generatePayslipReport.mockRejectedValue(error);
    const res = mockResponse();

    await expect(
      controller.payslips({} as any, currentUser, res),
    ).rejects.toThrow('boom');

    expect(log).toHaveBeenCalledWith(
      expect.objectContaining({
        metadata: expect.objectContaining({ success: false }),
      }),
    );
    expect(res.json).not.toHaveBeenCalled();
    expect(res.send).not.toHaveBeenCalled();
  });
});
