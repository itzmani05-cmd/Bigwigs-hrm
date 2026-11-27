import { StreamableFile } from '@nestjs/common';
import { PayrollReportsController } from './payroll-reports.controller';

describe('PayrollReportsController', () => {
  const generatePayslipReport = jest.fn();
  const shiftNamesByEmployeeCode = jest.fn().mockResolvedValue(new Map());
  const reportsService = {
    generatePayslipReport,
    shiftNamesByEmployeeCode,
  } as any;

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

  const forPayrollItem = jest.fn();
  const payslipPdf = { forPayrollItem } as any;

  let controller: PayrollReportsController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new PayrollReportsController(
      reportsService,
      auditService,
      payslipPdf,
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

    await controller.payslips({}, currentUser, res);

    expect(res.setHeader).toHaveBeenCalledWith(
      'Content-Type',
      'text/csv; charset=utf-8',
    );
    expect(res.setHeader).toHaveBeenCalledWith(
      'Content-Disposition',
      expect.stringContaining('attachment; filename="payslips-'),
    );
    expect(res.send).toHaveBeenCalledWith(expect.stringContaining('E001'));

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
    expect(res.send).not.toHaveBeenCalled();
  });

  describe('JSON rows for the app (format=json)', () => {
    const payload = {
      items: [
        {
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

    it('returns the rows as JSON instead of a file', async () => {
      generatePayslipReport.mockResolvedValue(payload);
      const res = mockResponse();

      await controller.payslips({ format: 'json' }, currentUser, res);

      expect(res.json).toHaveBeenCalledWith(payload);
      expect(res.send).not.toHaveBeenCalled();
      expect(res.setHeader).not.toHaveBeenCalled();
    });

    it('is still audited, as JSON, without the row data', async () => {
      generatePayslipReport.mockResolvedValue(payload);
      await controller.payslips(
        { format: 'json' },
        currentUser,
        mockResponse(),
      );

      const entry = log.mock.calls[0][0];
      expect(entry.action).toBe('PAYROLL_REPORT_GENERATED');
      expect(entry.metadata).toMatchObject({ format: 'json', success: true });
      expect(JSON.stringify(entry.metadata)).not.toContain('44000');
    });

    it('stays a CSV download unless JSON is asked for', async () => {
      generatePayslipReport.mockResolvedValue(payload);
      for (const query of [{}, { format: 'csv' as const }]) {
        const res = mockResponse();
        await controller.payslips(query, currentUser, res);
        expect(res.send).toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
      }
    });
  });

  describe('PDF payslip', () => {
    const pdf = Buffer.from('%PDF-1.3 test');

    beforeEach(() => {
      forPayrollItem.mockResolvedValue({
        buffer: pdf,
        fileName: 'Payslip-E001-Oct-2026.pdf',
      });
    });

    it('serves it inline by default, never cached', async () => {
      const res = mockResponse();
      const file = await controller.payslipPdfFile(
        'item-1',
        undefined,
        currentUser,
        res,
      );

      expect(forPayrollItem).toHaveBeenCalledWith('item-1', 'user-1');
      expect(res.setHeader).toHaveBeenCalledWith(
        'Content-Type',
        'application/pdf',
      );
      expect(res.setHeader).toHaveBeenCalledWith(
        'Content-Disposition',
        'inline; filename="Payslip-E001-Oct-2026.pdf"',
      );
      expect(res.setHeader).toHaveBeenCalledWith(
        'Cache-Control',
        'private, no-store',
      );
      expect(file).toBeInstanceOf(StreamableFile);
    });

    it('serves it as an attachment when a download is asked for', async () => {
      const res = mockResponse();
      await controller.payslipPdfFile('item-1', 'true', currentUser, res);
      expect(res.setHeader).toHaveBeenCalledWith(
        'Content-Disposition',
        'attachment; filename="Payslip-E001-Oct-2026.pdf"',
      );
    });

    it('lets the service decide who may have it, passing the caller through', async () => {
      forPayrollItem.mockRejectedValue(new Error('Payslip not found'));
      await expect(
        controller.payslipPdfFile(
          'item-9',
          undefined,
          { id: 'user-7' } as any,
          mockResponse(),
        ),
      ).rejects.toThrow('Payslip not found');
      expect(forPayrollItem).toHaveBeenCalledWith('item-9', 'user-7');
    });
  });
});
