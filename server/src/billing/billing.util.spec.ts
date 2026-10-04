import { BadRequestException } from '@nestjs/common';
import {
  computeLine,
  computeTotals,
  deriveInvoiceStatus,
  money,
  pctChange,
  toDbDate,
} from './billing.util';

describe('billing.util', () => {
  describe('computeLine', () => {
    it('takes the discount off before charging tax', () => {
      const line = computeLine({
        quantity: 2,
        unitRate: 50000,
        discount: 10000,
        taxRate: 18,
      });
      expect(money(line.gross)).toBe(100000);
      expect(money(line.lineSubtotal)).toBe(90000);
      expect(money(line.lineTax)).toBe(16200);
      expect(money(line.lineTotal)).toBe(106200);
    });

    it('rounds tax half-up to paise', () => {
      // 333.33 x 18% = 59.9994 -> 60.00; 0.10 x 5% = 0.005 -> 0.01
      expect(
        money(
          computeLine({ quantity: 1, unitRate: 333.33, taxRate: 18 }).lineTax,
        ),
      ).toBe(60);
      expect(
        money(computeLine({ quantity: 1, unitRate: 0.1, taxRate: 5 }).lineTax),
      ).toBe(0.01);
    });

    it('avoids floating point drift', () => {
      const line = computeLine({ quantity: 3, unitRate: 0.1, taxRate: 0 });
      expect(money(line.lineTotal)).toBe(0.3);
    });

    it('rejects a discount larger than the line', () => {
      expect(() =>
        computeLine({ quantity: 1, unitRate: 100, discount: 101 }),
      ).toThrow(BadRequestException);
    });
  });

  it('computeTotals sums gross, discount and tax across lines', () => {
    const totals = computeTotals([
      computeLine({
        quantity: 1,
        unitRate: 100000,
        discount: 5000,
        taxRate: 18,
      }),
      computeLine({ quantity: 4, unitRate: 2500, taxRate: 0 }),
    ]);
    expect(money(totals.subtotal)).toBe(110000);
    expect(money(totals.discountTotal)).toBe(5000);
    expect(money(totals.taxTotal)).toBe(17100);
    expect(money(totals.grandTotal)).toBe(122100);
  });

  describe('deriveInvoiceStatus', () => {
    const base = {
      status: 'SENT' as const,
      grandTotal: 1000,
      amountPaid: 0,
      dueDate: toDbDate('2026-10-10'),
    };

    it('keeps DRAFT and CANCELLED as set', () => {
      expect(
        deriveInvoiceStatus(
          { ...base, status: 'DRAFT', amountPaid: 1000 },
          '2026-12-01',
        ),
      ).toBe('DRAFT');
      expect(
        deriveInvoiceStatus({ ...base, status: 'CANCELLED' }, '2026-12-01'),
      ).toBe('CANCELLED');
    });

    it('is PAID once fully paid, even past due', () => {
      expect(
        deriveInvoiceStatus(
          { ...base, status: 'OVERDUE', amountPaid: 1000 },
          '2026-12-01',
        ),
      ).toBe('PAID');
    });

    it('is OVERDUE only after the due date', () => {
      expect(deriveInvoiceStatus(base, '2026-10-10')).toBe('SENT');
      expect(deriveInvoiceStatus(base, '2026-10-11')).toBe('OVERDUE');
      expect(
        deriveInvoiceStatus({ ...base, amountPaid: 400 }, '2026-10-11'),
      ).toBe('OVERDUE');
    });

    it('is PARTIALLY_PAID when part paid and not yet due', () => {
      expect(
        deriveInvoiceStatus({ ...base, amountPaid: 400 }, '2026-10-01'),
      ).toBe('PARTIALLY_PAID');
    });

    it('reopens a paid invoice when its payment is reversed', () => {
      expect(
        deriveInvoiceStatus(
          { ...base, status: 'PAID', amountPaid: 0 },
          '2026-10-01',
        ),
      ).toBe('SENT');
    });
  });

  it('toDbDate rejects impossible dates', () => {
    expect(toDbDate('2026-02-28').toISOString()).toBe(
      '2026-02-28T00:00:00.000Z',
    );
    expect(() => toDbDate('2026-02-30')).toThrow(BadRequestException);
  });

  it('pctChange handles a zero baseline', () => {
    expect(pctChange(120, 100)).toBe(20);
    expect(pctChange(0, 0)).toBe(0);
    expect(pctChange(50, 0)).toBe(100);
  });
});
