import type { CompanyProfile } from '../../common/company-profile';

/**
 * Everything a printed payslip shows, worked out from a payroll item. Kept
 * free of Prisma and PDF code so the figures can be tested on their own.
 */
export interface PayslipRow {
  label: string;
  amount: number;
}

export interface PayslipModel {
  company: CompanyProfile;
  title: string;
  payslipNumber: string;
  /** False for a finalized payslip HR has not published to the employee yet. */
  published: boolean;
  employee: {
    name: string;
    code: string;
    designation: string | null;
    department: string | null;
    joiningDate: string | null;
    /** Masked, e.g. XXXXXX234F. */
    pan: string | null;
    /** e.g. "HDFC Bank, A/C XXXX6789". */
    bank: string | null;
  };
  period: { start: string; end: string; payDate: string | null };
  days: { calendar: number; paid: number; lop: number };
  earnings: PayslipRow[];
  deductions: PayslipRow[];
  totalEarnings: number;
  totalDeductions: number;
  netPay: number;
  netPayInWords: string;
  employerContributions: PayslipRow[];
  ytd: {
    label: string;
    earnings: number;
    deductions: number;
    net: number;
    tds: number;
  } | null;
  fileName: string;
}

// --- number formatting -------------------------------------------------------

const round2 = (value: number) => Math.round(value * 100) / 100;

const ONES = [
  'Zero',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

const belowHundred = (n: number) =>
  n < 20
    ? ONES[n]
    : `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ''}`;

const belowThousand = (n: number) => {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  return [
    hundreds ? `${ONES[hundreds]} Hundred` : '',
    rest ? belowHundred(rest) : '',
  ]
    .filter(Boolean)
    .join(' ');
};

/** 83000 -> "Rupees Eighty Three Thousand Only" (Indian grouping: lakh, crore). */
export const amountInWords = (amount: number) => {
  const value = round2(Math.max(0, amount));
  const rupees = Math.floor(value);
  const paise = Math.round((value - rupees) * 100);

  const crore = Math.floor(rupees / 10_000_000);
  const lakh = Math.floor((rupees % 10_000_000) / 100_000);
  const thousand = Math.floor((rupees % 100_000) / 1000);
  const rest = rupees % 1000;
  const words = [
    crore ? `${belowThousand(crore)} Crore` : '',
    lakh ? `${belowHundred(lakh)} Lakh` : '',
    thousand ? `${belowHundred(thousand)} Thousand` : '',
    rest ? belowThousand(rest) : '',
  ]
    .filter(Boolean)
    .join(' ');

  const rupeeWords = `Rupees ${words || 'Zero'}`;
  return paise
    ? `${rupeeWords} and ${belowHundred(paise)} Paise Only`
    : `${rupeeWords} Only`;
};

/** Keeps the last four characters: ABCDE1234F -> XXXXXX234F. */
export const maskPan = (pan: string | null | undefined) => {
  const clean = pan?.trim().toUpperCase();
  if (!clean) return null;
  return clean.length <= 4
    ? clean
    : `${'X'.repeat(clean.length - 4)}${clean.slice(-4)}`;
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const monthName = (month: number) => MONTHS[month - 1] ?? String(month);

/** 2026-10-31 -> "31 Oct 2026". */
export const displayDate = (value: Date | string | null | undefined) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

// --- building the model ------------------------------------------------------

type Money = number | { toString(): string } | null | undefined;
const num = (value: Money) =>
  value === null || value === undefined ? 0 : Number(value);

export interface PayslipSource {
  company: CompanyProfile;
  payslip: { payslipNumber: string; status: string };
  employee: {
    employeeCode: string;
    firstName: string;
    lastName: string | null;
    displayName: string | null;
    joiningDate: Date | null;
    department: { name: string } | null;
    designation: { name: string } | null;
    personalInfo: { panNumber: string | null } | null;
    bankDetail: { bankName: string; accountLast4: string } | null;
  };
  run: {
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date;
    periodEnd: Date;
    payDate: Date | null;
  };
  item: {
    calendarDays: number;
    paidDays: Money;
    lopDays: Money;
    totalEarnings: Money;
    totalDeductions: Money;
    netSalary: Money;
  };
  lines: Array<{
    type: string;
    amount: Money;
    component: { name: string };
  }>;
  adjustments: Array<{
    name: string;
    amount: Money;
    isEarning: boolean;
    status: string;
  }>;
  /** Earlier finalized items this financial year, plus this one. */
  yearToDate: {
    label: string;
    items: Array<{
      totalEarnings: Money;
      totalDeductions: Money;
      netSalary: Money;
      tds: Money;
    }>;
  } | null;
}

const nameOf = (employee: PayslipSource['employee']) =>
  employee.displayName?.trim() ||
  [employee.firstName, employee.lastName].filter(Boolean).join(' ');

/** Adjustments come after the standing components, labelled as HR entered them. */
const adjustmentLabel = (name: string) => name.trim() || 'Adjustment';

export const buildPayslipModel = (source: PayslipSource): PayslipModel => {
  const { employee, run, item } = source;
  const linesOf = (...types: string[]) =>
    source.lines
      .filter((line) => types.includes(line.type) && num(line.amount) !== 0)
      .map((line) => ({
        label: line.component.name,
        amount: round2(num(line.amount)),
      }));
  const live = source.adjustments.filter((a) => a.status !== 'CANCELLED');
  const adjustmentRows = (earning: boolean) =>
    live
      .filter((a) => a.isEarning === earning)
      .map((a) => ({
        label: adjustmentLabel(a.name),
        amount: round2(num(a.amount)),
      }));

  const earnings = [
    ...linesOf('EARNING', 'REIMBURSEMENT'),
    ...adjustmentRows(true),
  ];
  const deductions = [...linesOf('DEDUCTION'), ...adjustmentRows(false)];
  const netPay = round2(num(item.netSalary));
  const month = monthName(run.payrollMonth);

  return {
    company: source.company,
    title: `Payslip for ${month} ${run.payrollYear}`,
    payslipNumber: source.payslip.payslipNumber,
    published: source.payslip.status === 'PUBLISHED',
    employee: {
      name: nameOf(employee),
      code: employee.employeeCode,
      designation: employee.designation?.name ?? null,
      department: employee.department?.name ?? null,
      joiningDate: displayDate(employee.joiningDate),
      pan: maskPan(employee.personalInfo?.panNumber),
      bank: employee.bankDetail
        ? `${employee.bankDetail.bankName}, A/C XXXX${employee.bankDetail.accountLast4}`
        : null,
    },
    period: {
      start: displayDate(run.periodStart) ?? '',
      end: displayDate(run.periodEnd) ?? '',
      payDate: displayDate(run.payDate),
    },
    days: {
      calendar: item.calendarDays,
      paid: num(item.paidDays),
      lop: num(item.lopDays),
    },
    earnings,
    deductions,
    totalEarnings: round2(num(item.totalEarnings)),
    totalDeductions: round2(num(item.totalDeductions)),
    netPay,
    netPayInWords: amountInWords(netPay),
    employerContributions: linesOf('EMPLOYER_CONTRIBUTION'),
    ytd: source.yearToDate
      ? {
          label: source.yearToDate.label,
          earnings: round2(
            source.yearToDate.items.reduce(
              (s, i) => s + num(i.totalEarnings),
              0,
            ),
          ),
          deductions: round2(
            source.yearToDate.items.reduce(
              (s, i) => s + num(i.totalDeductions),
              0,
            ),
          ),
          net: round2(
            source.yearToDate.items.reduce((s, i) => s + num(i.netSalary), 0),
          ),
          tds: round2(
            source.yearToDate.items.reduce((s, i) => s + num(i.tds), 0),
          ),
        }
      : null,
    fileName:
      `Payslip-${employee.employeeCode}-${month.slice(0, 3)}-${run.payrollYear}.pdf`.replace(
        /[^A-Za-z0-9._-]/g,
        '_',
      ),
  };
};
