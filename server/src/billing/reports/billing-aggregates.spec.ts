import { toDbDate } from '../billing.util';
import {
  aging,
  enumerateBuckets,
  previousRange,
  resolveRange,
  revenueByClient,
  revenueByProject,
  revenueTrend,
  statusBreakdown,
} from './billing-aggregates';

const acme = { id: 'c1', name: 'Acme' };
const globex = { id: 'c2', name: 'Globex' };
const web = { id: 'p1', name: 'Website' };
const app = { id: 'p2', name: 'Mobile App' };

describe('billing-aggregates', () => {
  describe('ranges', () => {
    it('defaults to the current month', () => {
      expect(resolveRange(undefined, undefined, '2026-02-14')).toEqual({
        from: '2026-02-01',
        to: '2026-02-28',
      });
    });

    it('compares a calendar month with the previous calendar month', () => {
      expect(previousRange({ from: '2026-03-01', to: '2026-03-31' })).toEqual({
        from: '2026-02-01',
        to: '2026-02-28',
      });
    });

    it('compares other ranges with the same number of days before', () => {
      expect(previousRange({ from: '2026-03-10', to: '2026-03-19' })).toEqual({
        from: '2026-02-28',
        to: '2026-03-09',
      });
    });

    it('rejects inverted ranges', () => {
      expect(() =>
        resolveRange('2026-03-10', '2026-03-01', '2026-03-10'),
      ).toThrow();
    });
  });

  describe('enumerateBuckets', () => {
    it('lists every month, including the one after a 31st', () => {
      const keys = enumerateBuckets(
        { from: '2026-01-31', to: '2026-04-02' },
        'month',
      ).map((b) => b.key);
      expect(keys).toEqual(['2026-01', '2026-02', '2026-03', '2026-04']);
    });

    it('includes a final partial ISO week', () => {
      // 2026-10-07 is a Wednesday; 2026-10-12 is the following Monday.
      const keys = enumerateBuckets(
        { from: '2026-10-07', to: '2026-10-12' },
        'week',
      ).map((b) => b.key);
      expect(keys).toEqual(['2026-10-05', '2026-10-12']);
    });

    it('labels quarters and multi-year months', () => {
      expect(
        enumerateBuckets(
          { from: '2026-01-01', to: '2026-06-30' },
          'quarter',
        ).map((b) => b.label),
      ).toEqual(['Q1 2026', 'Q2 2026']);
      expect(
        enumerateBuckets({ from: '2025-12-01', to: '2026-01-31' }, 'month').map(
          (b) => b.label,
        ),
      ).toEqual(['Dec 2025', 'Jan 2026']);
    });

    it('refuses too many buckets', () => {
      expect(() =>
        enumerateBuckets({ from: '2020-01-01', to: '2026-01-01' }, 'day'),
      ).toThrow();
    });
  });

  it('revenueTrend sums invoiced by invoice date and paid by payment date', () => {
    const trend = revenueTrend(
      { from: '2026-01-01', to: '2026-03-31' },
      'month',
      [
        { invoiceDate: toDbDate('2026-01-05'), grandTotal: 1000 },
        { invoiceDate: toDbDate('2026-01-20'), grandTotal: 500 },
        { invoiceDate: toDbDate('2026-03-01'), grandTotal: 200 },
      ],
      [{ paymentDate: toDbDate('2026-02-10'), amount: 1200 }],
    );
    expect(trend).toEqual([
      { period: '2026-01', label: 'Jan', invoiced: 1500, paid: 0 },
      { period: '2026-02', label: 'Feb', invoiced: 0, paid: 1200 },
      { period: '2026-03', label: 'Mar', invoiced: 200, paid: 0 },
    ]);
  });

  it('statusBreakdown counts each status with a percentage', () => {
    const result = statusBreakdown([
      { status: 'PAID', grandTotal: 100 },
      { status: 'PAID', grandTotal: 50 },
      { status: 'OVERDUE', grandTotal: 25 },
      { status: 'SENT', grandTotal: 10 },
    ]);
    expect(result.total).toBe(4);
    expect(result.items.find((i) => i.status === 'PAID')).toEqual({
      status: 'PAID',
      count: 2,
      amount: 150,
      pct: 50,
    });
    expect(result.items.find((i) => i.status === 'OVERDUE')?.pct).toBe(25);
  });

  const invoices = [
    {
      id: 'i1',
      grandTotal: 1000,
      amountPaid: 500,
      client: acme,
      items: [
        { lineTotal: 750, project: web },
        { lineTotal: 250, project: app },
      ],
    },
    {
      id: 'i2',
      grandTotal: 400,
      amountPaid: 400,
      client: acme,
      items: [{ lineTotal: 400, project: web }],
    },
    {
      id: 'i3',
      grandTotal: 3000,
      amountPaid: 0,
      client: globex,
      items: [{ lineTotal: 3000, project: null }],
    },
  ];

  it('revenueByClient ranks clients by amount invoiced', () => {
    expect(revenueByClient(invoices)).toEqual([
      {
        id: 'c2',
        name: 'Globex',
        invoiceCount: 1,
        totalInvoiced: 3000,
        totalPaid: 0,
        outstanding: 3000,
      },
      {
        id: 'c1',
        name: 'Acme',
        invoiceCount: 2,
        totalInvoiced: 1400,
        totalPaid: 900,
        outstanding: 500,
      },
    ]);
    expect(revenueByClient(invoices, 1)).toHaveLength(1);
  });

  it('revenueByProject pro-rates payments across the lines of an invoice', () => {
    expect(revenueByProject(invoices)).toEqual([
      {
        id: 'p1',
        name: 'Website',
        invoiceCount: 2,
        totalInvoiced: 1150,
        totalPaid: 775,
        outstanding: 375,
      },
      {
        id: 'p2',
        name: 'Mobile App',
        invoiceCount: 1,
        totalInvoiced: 250,
        totalPaid: 125,
        outstanding: 125,
      },
    ]);
  });

  it('aging buckets open balances by days past due', () => {
    const result = aging(
      [
        {
          id: 'a',
          dueDate: toDbDate('2026-10-10'),
          grandTotal: 100,
          amountPaid: 0,
          client: acme,
        },
        {
          id: 'b',
          dueDate: toDbDate('2026-10-01'),
          grandTotal: 300,
          amountPaid: 100,
          client: acme,
        },
        {
          id: 'c',
          dueDate: toDbDate('2026-06-01'),
          grandTotal: 50,
          amountPaid: 0,
          client: globex,
        },
        {
          id: 'd',
          dueDate: toDbDate('2026-06-01'),
          grandTotal: 50,
          amountPaid: 50,
          client: globex,
        },
      ],
      '2026-10-03',
    );
    expect(result.buckets.map((b) => [b.key, b.count, b.amount])).toEqual([
      ['current', 1, 100],
      ['1_30', 1, 200],
      ['31_60', 0, 0],
      ['61_90', 0, 0],
      ['90_plus', 1, 50],
    ]);
    expect(result.total).toBe(350);
    expect(result.clients[0]).toMatchObject({
      id: 'c1',
      current: 100,
      '1_30': 200,
      total: 300,
    });
  });
});
