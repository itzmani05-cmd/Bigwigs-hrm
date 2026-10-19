import { toCsv } from './csv.util';

describe('toCsv', () => {
  const columns = [
    { header: 'Name', value: (r: { name: string; amount: number }) => r.name },
    {
      header: 'Amount',
      value: (r: { name: string; amount: number }) => r.amount,
    },
  ];

  it('quotes fields containing commas, quotes and newlines', () => {
    expect(toCsv([{ name: 'Acme, "Inc"', amount: 10 }], columns)).toBe(
      'Name,Amount\r\n"Acme, ""Inc""",10',
    );
  });

  it.each(['=HYPERLINK("x")', '+1+1', '-2+3', '@SUM(A1)', '\tcmd'])(
    'neutralises a text cell that starts like a formula: %j',
    (name) => {
      const [, row] = toCsv([{ name, amount: 1 }], columns).split('\r\n');
      expect(row.replace(/^"/, '').startsWith(`'`)).toBe(true);
    },
  );

  it('leaves negative numbers as numbers', () => {
    expect(toCsv([{ name: 'Refund', amount: -500 }], columns)).toBe(
      'Name,Amount\r\nRefund,-500',
    );
  });
});
