import 'dotenv/config';
import { pdfTextOf } from './helpers/pdf-text';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  standardStructureId,
  suite,
} from './helpers/payroll-harness';

/**
 * The PDF payslip, end to end: real payroll runs in a real database, then the
 * download over HTTP. The figures on the PDF are checked against the database,
 * and so are the rules about who may download which payslip. See
 * helpers/payroll-harness.ts for how to run it.
 */
const inr = (value: number) =>
  `Rs. ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const AUG = { payrollMonth: 8, payrollYear: 2026 };
const SEP = { payrollMonth: 9, payrollYear: 2026 };

suite('PDF payslip (e2e)', () => {
  let h: Harness;
  let hr: Agent;
  let alice: Agent;
  let bob: Agent;
  let outsider: Agent; // an employee with no payslips of their own
  const emp: Record<string, string> = {};
  const ids: Record<string, string> = {};

  const download = (agent: Agent, itemId: string, query = '') =>
    agent
      .get(`/api/v1/payroll/reports/payslips/${itemId}/pdf${query}`)
      .buffer(true)
      .parse((res, callback) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => callback(null, Buffer.concat(chunks)));
      });

  const itemOf = (employeeId: string, run: string) =>
    h.prisma.payrollItem.findFirstOrThrow({
      where: { employeeId, payrollRunId: ids[run] },
      include: {
        lines: { include: { component: true } },
        adjustments: true,
        payslip: true,
      },
    });

  beforeAll(async () => {
    h = await bootstrap();
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR');
    const a = await h.makeUser(`alice-${stamp}@e2e.test`, 'Employee', {
      code: `AL${stamp}`.toUpperCase(),
      first: 'Alice',
      state: 'Karnataka',
      joining: '2025-01-06',
    });
    const b = await h.makeUser(`bob-${stamp}@e2e.test`, 'Employee', {
      code: `BO${stamp}`.toUpperCase(),
      first: 'Bob',
      state: 'Karnataka',
      joining: '2025-02-03',
    });
    await h.makeUser(`out-${stamp}@e2e.test`, 'Employee');
    emp.alice = a.employee.id;
    emp.bob = b.employee.id;
    await h.prisma.employeePersonalInfo.update({
      where: { employeeId: emp.alice },
      data: { panNumber: 'ABCDE1234F' },
    });
    await h.prisma.employeeBankDetail.create({
      data: {
        employeeId: emp.alice,
        accountHolderName: 'Alice E2E',
        bankName: 'HDFC Bank',
        accountLast4: '6789',
        accountNumberEnc: 'not-a-real-ciphertext',
        ifsc: 'HDFC0001234',
      },
    });

    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    alice = await h.signIn(`alice-${stamp}@e2e.test`);
    bob = await h.signIn(`bob-${stamp}@e2e.test`);
    outsider = await h.signIn(`out-${stamp}@e2e.test`);

    const structure = await standardStructureId(hr);
    for (const [key, gross] of [
      ['alice', 110000],
      ['bob', 40000],
    ] as const) {
      await hr
        .post(`/api/v1/payroll/employees/${emp[key]}/salary`)
        .send({
          salaryStructureId: structure,
          monthlyGross: gross,
          effectiveFrom: '2026-04-01',
        })
        .expect(201);
    }
    await hr.post('/api/v1/payroll/professional-tax-rules').send({
      stateCode: 'KA',
      authorityName: 'Karnataka',
      effectiveFrom: '2026-04-01',
      minimumSalary: 25000,
      taxAmount: 200,
      frequency: 'MONTHLY',
    });

    // Bob misses a day in August so the slip shows loss of pay.
    await h.prisma.attendance.create({
      data: {
        employeeId: emp.bob,
        attendanceDate: new Date('2026-08-12T00:00:00Z'),
        status: 'ABSENT',
      },
    });

    // August: calculated, finalized and published.
    const aug = await hr.post('/api/v1/payroll/runs').send(AUG).expect(201);
    ids.aug = aug.body.id;
    await hr.post(`/api/v1/payroll/runs/${ids.aug}/calculate`).expect(201);
    await hr.post(`/api/v1/payroll/runs/${ids.aug}/approve`).expect(201);
    await hr
      .post(`/api/v1/payroll/runs/${ids.aug}/finalize`)
      .send({})
      .expect(201);
    await hr
      .post(`/api/v1/payroll/runs/${ids.aug}/payslips/publish`)
      .send({})
      .expect(201);

    // September: Alice gets a bonus and a recovery; finalized but NOT published.
    const sep = await hr.post('/api/v1/payroll/runs').send(SEP).expect(201);
    ids.sep = sep.body.id;
    await hr.post(`/api/v1/payroll/runs/${ids.sep}/calculate`).expect(201);
    const aliceSep = await itemOf(emp.alice, 'sep');
    const bonus = await hr
      .post(`/api/v1/payroll/runs/${ids.sep}/items/${aliceSep.id}/adjustments`)
      .send({
        type: 'BONUS',
        name: 'Diwali bonus',
        amount: 5000,
        isEarning: true,
        taxable: true,
      })
      .expect(201);
    await hr
      .post(
        `/api/v1/payroll/runs/${ids.sep}/items/${bonus.body.id}/adjustments`,
      )
      .send({
        type: 'RECOVERY',
        name: 'Advance recovery',
        amount: 3000,
        isEarning: false,
      })
      .expect(201);
    await hr.post(`/api/v1/payroll/runs/${ids.sep}/approve`).expect(201);
    await hr
      .post(`/api/v1/payroll/runs/${ids.sep}/finalize`)
      .send({})
      .expect(201);

    ids.aliceAug = (await itemOf(emp.alice, 'aug')).id;
    ids.bobAug = (await itemOf(emp.bob, 'aug')).id;
    ids.aliceSep = (await itemOf(emp.alice, 'sep')).id;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 30_000);

  describe('an employee downloads their own payslip', () => {
    it('gets a PDF with the right headers', async () => {
      const res = await download(alice, ids.aliceAug).expect(200);
      expect(res.headers['content-type']).toContain('application/pdf');
      expect(res.headers['content-disposition']).toMatch(
        /^inline; filename="Payslip-AL[A-Z0-9]+-Aug-2026\.pdf"$/,
      );
      expect(res.headers['cache-control']).toContain('no-store');
      const body = res.body as Buffer;
      expect(body.subarray(0, 5).toString()).toBe('%PDF-');
    });

    it('can ask for it as a download', async () => {
      const res = await download(alice, ids.aliceAug, '?download=true').expect(
        200,
      );
      expect(res.headers['content-disposition']).toMatch(/^attachment; /);
    });

    it('prints the employee, company and masked identifiers', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      const item = await itemOf(emp.alice, 'aug');
      expect(text).toContain('Alice E2E');
      expect(text).toContain('PAYSLIP');
      expect(text).toContain('August 2026');
      expect(text).toContain(item.payslip.payslipNumber);
      expect(text).toContain('XXXXXX234F');
      expect(text).not.toContain('ABCDE1234F');
      expect(text).toContain('HDFC Bank, A/C XXXX6789');
      expect(text).toContain('01 Aug 2026 - 31 Aug 2026');
    });

    it('prints every earning and deduction exactly as calculated, and the totals', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      const item = await itemOf(emp.alice, 'aug');

      const printed = item.lines.filter((l: any) =>
        ['EARNING', 'DEDUCTION'].includes(l.type),
      );
      expect(printed.length).toBeGreaterThanOrEqual(6);
      for (const l of printed) {
        expect(text).toContain(l.component.name);
        expect(text).toContain(inr(Number(l.amount)));
      }
      expect(text).toContain(inr(Number(item.totalEarnings)));
      expect(text).toContain(inr(Number(item.totalDeductions)));
      expect(text).toContain(inr(Number(item.netSalary)));
      expect(text).toContain('Total earnings');
      expect(text).toContain('Total deductions');
      expect(text).toContain('NET PAY');
    });

    it('prints the net pay in words that match the figure', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      const item = await itemOf(emp.alice, 'aug');
      const net = Number(item.netSalary);
      // 110000 gross: net is a five-figure amount, so the words start like this.
      expect(net).toBeGreaterThan(80000);
      expect(text).toMatch(/Rupees (Ninety|Eighty|One Lakh)[A-Za-z ]* Only/);
    });

    it('shows year-to-date figures that add up the months finalized so far', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      const item = await itemOf(emp.alice, 'aug');
      expect(text).toContain('Year to date');
      expect(text).toContain('Apr 2026 - Aug 2026');
      // Only August exists so far, so year to date equals this month.
      expect(
        text.split(inr(Number(item.totalEarnings))).length,
      ).toBeGreaterThan(2);
    });

    it('shows loss of pay days when there were some', async () => {
      const text = pdfTextOf(
        (await download(bob, ids.bobAug).expect(200)).body as Buffer,
      );
      expect(text).toContain('Loss of pay');
      expect(text).toContain('1 day(s)');
      expect(text).toContain('30 of 31');
    });

    it('does not mention loss of pay when there was none', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      expect(text).not.toContain('Loss of pay');
      expect(text).toContain('31 of 31');
    });

    it('never shows the "not yet published" banner on a published payslip', async () => {
      const text = pdfTextOf(
        (await download(alice, ids.aliceAug).expect(200)).body as Buffer,
      );
      expect(text).not.toContain('NOT YET PUBLISHED');
    });
  });

  describe('bonuses and recoveries', () => {
    it('print as lines, and the printed rows add up to the printed totals', async () => {
      const text = pdfTextOf(
        (await download(hr, ids.aliceSep).expect(200)).body as Buffer,
      );
      const item = await itemOf(emp.alice, 'sep');
      expect(item.adjustments).toHaveLength(2);
      expect(text).toContain('Diwali bonus');
      expect(text).toContain(inr(5000));
      expect(text).toContain('Advance recovery');
      expect(text).toContain(inr(3000));

      // Rows = lines + adjustments, and they reconcile with the stored totals.
      const earningRows =
        item.lines
          .filter((l: any) => ['EARNING', 'REIMBURSEMENT'].includes(l.type))
          .reduce((s: number, l: any) => s + Number(l.amount), 0) + 5000;
      const deductionRows =
        item.lines
          .filter((l: any) => l.type === 'DEDUCTION')
          .reduce((s: number, l: any) => s + Number(l.amount), 0) + 3000;
      expect(Math.round(earningRows * 100) / 100).toBeCloseTo(
        Number(item.totalEarnings),
        2,
      );
      expect(Math.round(deductionRows * 100) / 100).toBeCloseTo(
        Number(item.totalDeductions),
        2,
      );
      expect(
        Number(item.totalEarnings) - Number(item.totalDeductions),
      ).toBeCloseTo(Number(item.netSalary), 2);
    });
  });

  describe('who may download what', () => {
    it('lets HR open a payslip that is not published yet, marked as such', async () => {
      const text = pdfTextOf(
        (await download(hr, ids.aliceSep).expect(200)).body as Buffer,
      );
      expect(text).toContain('NOT YET PUBLISHED TO EMPLOYEE');
    });

    it('keeps an unpublished payslip from the employee it belongs to', async () => {
      await download(alice, ids.aliceSep).expect(404);
    });

    it('gives the employee their September payslip once HR publishes it, with the year to date', async () => {
      await hr
        .post(`/api/v1/payroll/runs/${ids.sep}/payslips/publish`)
        .send({})
        .expect(201);
      const text = pdfTextOf(
        (await download(alice, ids.aliceSep).expect(200)).body as Buffer,
      );
      expect(text).not.toContain('NOT YET PUBLISHED');
      expect(text).toContain('Apr 2026 - Sep 2026');

      const aug = await itemOf(emp.alice, 'aug');
      const sep = await itemOf(emp.alice, 'sep');
      const ytdEarnings = Number(aug.totalEarnings) + Number(sep.totalEarnings);
      expect(text).toContain(inr(Math.round(ytdEarnings * 100) / 100));
    });

    it("refuses another employee's payslip, in the same words as for one that doesn't exist", async () => {
      const other = await download(bob, ids.aliceAug).expect(404);
      const missing = await download(bob, NIL).expect(404);
      // The error envelope echoes the request path and a timestamp, which differ
      // by design; what must be identical is what the caller is told.
      const told = (res: { body: Buffer }) => {
        const { statusCode, error, message } = JSON.parse(res.body.toString());
        return { statusCode, error, message };
      };
      expect(told(other)).toEqual(told(missing));
      expect(other.headers['content-type']).not.toContain('application/pdf');
    });

    it("lets HR open any employee's payslip", async () => {
      await download(hr, ids.bobAug).expect(200);
      await download(hr, ids.aliceAug).expect(200);
    });

    it('gives an employee with no payslips nothing, however they ask', async () => {
      await download(outsider, ids.aliceAug).expect(403);
    });

    it('needs a login', async () => {
      await download(h.anonymous(), ids.aliceAug).expect(401);
    });

    it('rejects a malformed id and an unknown one', async () => {
      await download(hr, 'not-a-uuid').expect(400);
      await download(hr, NIL).expect(404);
      await download(alice, NIL).expect(404);
    });

    it('has no payslip for someone whose payment is on hold', async () => {
      // A held employee gets no payslip at finalization; there is nothing to print.
      const oct = await hr
        .post('/api/v1/payroll/runs')
        .send({ payrollMonth: 10, payrollYear: 2026 })
        .expect(201);
      await hr
        .post(`/api/v1/payroll/runs/${oct.body.id}/calculate`)
        .expect(201);
      const bobOct = await h.prisma.payrollItem.findFirstOrThrow({
        where: { payrollRunId: oct.body.id, employeeId: emp.bob },
      });
      await hr
        .post(`/api/v1/payroll/runs/${oct.body.id}/items/${bobOct.id}/hold`)
        .send({})
        .expect(201);
      await hr.post(`/api/v1/payroll/runs/${oct.body.id}/approve`).expect(201);
      await hr
        .post(`/api/v1/payroll/runs/${oct.body.id}/finalize`)
        .send({})
        .expect(201);

      await download(hr, bobOct.id).expect(404);
      await download(bob, bobOct.id).expect(404);
    });
  });

  describe('finding the payslip to download', () => {
    it('lists each payslip as JSON with the id the PDF is fetched by', async () => {
      const list = await alice
        .get(
          '/api/v1/payroll/reports/payslips?payrollMonth=8&payrollYear=2026&format=json',
        )
        .expect(200);
      expect(list.headers['content-type']).toContain('application/json');
      expect(list.body.items).toHaveLength(1);
      const row = list.body.items[0];
      expect(row.payrollItemId).toBe(ids.aliceAug);
      expect(row.payslip.payslipNumber).toBeTruthy();
      // The same id opens the PDF.
      await download(alice, row.payrollItemId).expect(200);
    });

    it('still gives a CSV file when no format is asked for', async () => {
      const csv = await alice
        .get('/api/v1/payroll/reports/payslips?payrollMonth=8&payrollYear=2026')
        .expect(200);
      expect(csv.headers['content-type']).toContain('text/csv');
      expect(csv.text).toContain('Payslip Number');
    });

    it('only lists an employee their own published payslips as JSON', async () => {
      const list = await alice
        .get('/api/v1/payroll/reports/payslips?format=json&limit=100')
        .expect(200);
      expect(list.body.items.length).toBeGreaterThanOrEqual(2); // Aug and Sep
      for (const row of list.body.items) {
        expect(row.employeeId).toBe(emp.alice);
        expect(row.payslip.status).toBe('PUBLISHED');
      }
    });

    it('rejects an unknown format', async () => {
      await alice
        .get('/api/v1/payroll/reports/payslips?format=xml')
        .expect(400);
    });
  });
});
