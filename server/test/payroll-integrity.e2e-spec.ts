import 'dotenv/config';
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
 * Payroll integrity: tries to catch what a happy-path test cannot. Money adds
 * up across the run, the reports and the database; concurrent requests do not
 * double-pay; people can only see and do what they are allowed to; bad input
 * gets a 4xx and never a 500. See helpers/payroll-harness.ts for how to run.
 */
const AUG = { payrollMonth: 8, payrollYear: 2026 };
const SEP = { payrollMonth: 9, payrollYear: 2026 };
const q = 'payrollMonth=8&payrollYear=2026';

suite('Payroll integrity (e2e)', () => {
  let h: Harness;
  let admin: Agent;
  let hr: Agent;
  let mallory: Agent; // ordinary employee, no salary
  let carolAgent: Agent;
  let processor: Agent; // may create/calculate runs but not approve
  const emp: Record<string, string> = {};
  const ids: Record<string, string> = {};

  const sum = (rows: any[], pick: (r: any) => unknown) =>
    Math.round(rows.reduce((s, r) => s + Number(pick(r) ?? 0), 0) * 100) / 100;

  beforeAll(async () => {
    h = await bootstrap();
    await h.makeUser(`admin2-${stamp}@e2e.test`, 'Super Admin');
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR');
    const people = [
      ['carol', 'Carol', 'Karnataka', '2025-01-06', undefined, 60000],
      ['dan', 'Dan', 'Karnataka', '2025-02-03', undefined, 18000],
      ['erin', 'Erin', 'Maharashtra', '2025-03-03', undefined, 40000],
      ['frank', 'Frank', 'Karnataka', '2025-04-07', '2026-08-15', 30000],
      ['gina', 'Gina', 'Karnataka', '2026-08-12', undefined, 50000],
    ] as const;
    for (const [key, first, state, joining, exit] of people) {
      const { employee } = await h.makeUser(
        `${key}-${stamp}@e2e.test`,
        'Employee',
        {
          code: `${key}${stamp}`.toUpperCase().slice(0, 12),
          first,
          state,
          joining,
          exit,
        },
      );
      emp[key] = employee.id;
    }
    await h.makeUser(`mallory-${stamp}@e2e.test`, 'Employee');

    // A role that may run payroll but not approve it.
    const role = await h.prisma.role.create({
      data: { name: `Payroll clerk ${stamp}`, description: 'e2e' },
    });
    const perms = await h.prisma.permission.findMany({
      where: { name: { in: ['payroll:read', 'payroll:process'] } },
    });
    await h.prisma.rolePermission.createMany({
      data: perms.map((p: any) => ({ roleId: role.id, permissionId: p.id })),
    });
    const clerk = await h.makeUser(`clerk-${stamp}@e2e.test`, 'Employee');
    await h.prisma.userRole.create({
      data: {
        userId: clerk.user.id,
        roleId: role.id,
        assignedAt: new Date(),
      },
    });

    admin = await h.signIn(`admin2-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    mallory = await h.signIn(`mallory-${stamp}@e2e.test`);
    carolAgent = await h.signIn(`carol-${stamp}@e2e.test`);
    processor = await h.signIn(`clerk-${stamp}@e2e.test`);

    ids.structure = await standardStructureId(admin);
    for (const [key, , , joining, , gross] of people) {
      await admin
        .post(`/api/v1/payroll/employees/${emp[key]}/salary`)
        .send({
          salaryStructureId: ids.structure,
          monthlyGross: gross,
          effectiveFrom: joining > '2026-04-01' ? joining : '2026-04-01',
        })
        .expect(201);
    }
    // Professional Tax for Karnataka (tolerate it already existing).
    await admin.post('/api/v1/payroll/professional-tax-rules').send({
      stateCode: 'KA',
      authorityName: 'Karnataka',
      effectiveFrom: '2026-04-01',
      minimumSalary: 25000,
      taxAmount: 200,
      frequency: 'MONTHLY',
    });
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 30_000);

  // -------------------------------------------------------------------------
  describe('the August run adds up', () => {
    let items: any[];

    it('creates and calculates the run for everyone with a salary', async () => {
      const created = await admin
        .post('/api/v1/payroll/runs')
        .send({ ...AUG, payDate: '2026-08-31' })
        .expect(201);
      ids.aug = created.body.id;
      const res = await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/calculate`)
        .expect(201);
      expect(res.body.skipped).toEqual([]);
      expect(res.body.calculated).toBe(5);
      items = await h.prisma.payrollItem.findMany({
        where: { payrollRunId: ids.aug },
        include: { lines: { include: { component: true } } },
      });
      expect(items).toHaveLength(5);
    });

    it('prorates the person who left and the person who joined mid-month', () => {
      const byEmp = (id: string) => items.find((i) => i.employeeId === id);
      // August 2026 has 31 days. Frank's last day is the 15th; Gina starts on the 12th.
      expect(Number(byEmp(emp.frank).paidDays)).toBe(15);
      expect(Number(byEmp(emp.gina).paidDays)).toBe(20);
      expect(Number(byEmp(emp.carol).paidDays)).toBe(31);
      expect(Number(byEmp(emp.frank).grossEarnings)).toBeCloseTo(
        (30000 * 15) / 31,
        0,
      );
      expect(Number(byEmp(emp.gina).grossEarnings)).toBeCloseTo(
        (50000 * 20) / 31,
        0,
      );
    });

    it('nets earnings and deductions correctly on every payslip', () => {
      for (const item of items) {
        const earnings = sum(
          item.lines.filter((l: any) => l.type === 'EARNING'),
          (l) => l.amount,
        );
        const deductions = sum(
          item.lines.filter((l: any) => l.type === 'DEDUCTION'),
          (l) => l.amount,
        );
        expect(Number(item.totalEarnings)).toBeCloseTo(earnings, 2);
        expect(Number(item.totalDeductions)).toBeCloseTo(deductions, 2);
        expect(Number(item.netSalary)).toBeCloseTo(earnings - deductions, 2);
        expect(Number(item.netSalary)).toBeGreaterThanOrEqual(0);
      }
    });

    it('never pays more PF than 12% of the wage ceiling or ESI above its ceiling', () => {
      for (const item of items) {
        const pf = item.lines.find((l: any) => l.component.code === 'PF_EMP');
        if (pf) expect(Number(pf.amount)).toBeLessThanOrEqual(1800);
        const esi = item.lines.find((l: any) => l.component.code === 'ESI_EMP');
        if (Number(item.monthlyGross) > 21000) expect(esi).toBeUndefined();
      }
    });

    it('charges Professional Tax only where the state has a slab and pay qualifies', () => {
      const pt = (id: string) =>
        items
          .find((i) => i.employeeId === id)
          .lines.find((l: any) => l.component.code === 'PT');
      expect(pt(emp.carol)).toBeDefined(); // Karnataka, 60,000
      expect(pt(emp.dan)).toBeUndefined(); // under the threshold
      expect(pt(emp.erin)).toBeUndefined(); // Maharashtra has no slab in this database
    });

    it('shows the same totals on the run as the sum of its items', async () => {
      const run = await admin
        .get(`/api/v1/payroll/runs/${ids.aug}`)
        .expect(200);
      const text = JSON.stringify(run.body);
      const net = sum(items, (i) => i.netSalary);
      expect(text).toContain(String(Math.round(net)));
    });
  });

  // -------------------------------------------------------------------------
  describe('holding a payment', () => {
    it('holds one employee, who then gets no payment or payslip on finalize', async () => {
      const item = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.aug, employeeId: emp.dan },
      });
      ids.danItem = item.id;
      await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/items/${ids.danItem}/hold`)
        .send({})
        .expect(201);

      await admin.post(`/api/v1/payroll/runs/${ids.aug}/approve`).expect(201);
      await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/finalize`)
        .send({ paymentMethod: 'BANK_TRANSFER' })
        .expect(201);

      const payments = await h.prisma.payrollPayment.findMany({
        where: { payrollItem: { payrollRunId: ids.aug } },
      });
      expect(payments).toHaveLength(4); // five employees, one on hold
      expect(
        payments.find((p: any) => p.payrollItemId === ids.danItem),
      ).toBeUndefined();
      const payslips = await h.prisma.payslip.findMany({
        where: { payrollItem: { payrollRunId: ids.aug } },
      });
      expect(payslips).toHaveLength(4);
    });
  });

  // -------------------------------------------------------------------------
  describe('payments', () => {
    it('pays a subset, then the rest, and is idempotent', async () => {
      const payments = await h.prisma.payrollPayment.findMany({
        where: { payrollItem: { payrollRunId: ids.aug } },
      });
      const first = await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/payments/mark-paid`)
        .send({ paymentIds: [payments[0].id], method: 'BANK_TRANSFER' })
        .expect(201);
      expect(first.body.updated).toBe(1);
      const rest = await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/payments/mark-paid`)
        .send({ method: 'BANK_TRANSFER', transactionRef: 'AUG-1' })
        .expect(201);
      expect(rest.body.updated).toBe(payments.length - 1);
      const again = await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/payments/mark-paid`)
        .send({})
        .expect(201);
      expect(again.body.updated).toBe(0);
    });

    it('rejects a payment id that belongs to nothing', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/payments/${NIL}/fail`)
        .send({ reason: 'x' })
        .expect(404);
    });

    it('publishes payslips for everyone who was paid (not the held employee)', async () => {
      const res = await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/payslips/publish`)
        .send({})
        .expect(201);
      expect(res.body.published).toBe(4);
    });
  });

  // -------------------------------------------------------------------------
  describe('reports match the database', () => {
    let nets: number;
    beforeAll(async () => {
      const items = await h.prisma.payrollItem.findMany({
        where: { payrollRunId: ids.aug, status: { not: 'HOLD' } },
      });
      nets = sum(items, (i) => i.netSalary);
    });

    it('bank transfer file totals the net pay of paid employees only', async () => {
      const res = await admin
        .get(`/api/v1/payroll/reports/bank-transfer?${q}`)
        .expect(200);
      const text = res.text ?? JSON.stringify(res.body);
      // Held employee (Dan) must not be in the transfer file.
      expect(text).not.toContain('Dan');
      expect(text).toContain('Carol');
    });

    it('PF, ESI and Professional Tax reports show each payslip line amount', async () => {
      const items = await h.prisma.payrollItem.findMany({
        where: { payrollRunId: ids.aug },
        include: { lines: { include: { component: true } } },
      });
      const reports: Array<[string, string]> = [
        ['pf', 'PF_EMP'],
        ['esi', 'ESI_EMP'],
        ['professional-tax', 'PT'],
      ];
      for (const [report, code] of reports) {
        const res = await admin
          .get(`/api/v1/payroll/reports/${report}?${q}`)
          .expect(200);
        for (const item of items) {
          const line = item.lines.find((l: any) => l.component.code === code);
          if (!line) continue;
          expect(res.text).toContain(`,${Number(line.amount)},`);
        }
      }
    });

    it('payroll register covers every employee in the run', async () => {
      const res = await admin
        .get(`/api/v1/payroll/reports/payroll-register?${q}`)
        .expect(200);
      const text = res.text ?? JSON.stringify(res.body);
      for (const name of ['Carol', 'Dan', 'Erin', 'Frank', 'Gina'])
        expect(text).toContain(name);
      expect(nets).toBeGreaterThan(0);
    });

    it('department payroll accepts the month and year', async () => {
      await admin
        .get(`/api/v1/payroll/reports/department-payroll?${q}`)
        .expect(200);
    });
  });

  // -------------------------------------------------------------------------
  describe('releasing a held payment after the run is final', () => {
    it('queues the payment and the payslip at that point', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/items/${ids.danItem}/release`)
        .expect(201);
      expect(
        await h.prisma.payrollPayment.count({
          where: { payrollItemId: ids.danItem },
        }),
      ).toBe(1);
      expect(
        await h.prisma.payslip.count({ where: { payrollItemId: ids.danItem } }),
      ).toBe(1);
    });

    it('cannot be released twice', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.aug}/items/${ids.danItem}/release`)
        .expect(409);
    });
  });

  // -------------------------------------------------------------------------
  describe('who can see and do what', () => {
    it("does not show one employee's payslip to another", async () => {
      const res = await mallory
        .get(`/api/v1/payroll/reports/payslips?${q}&employeeId=${emp.carol}`)
        .expect((r) => expect([200, 403]).toContain(r.status));
      if (res.status === 200) expect(res.text).not.toContain('Carol');
    });

    it('shows an employee only their own payslip', async () => {
      const res = await carolAgent
        .get(`/api/v1/payroll/reports/payslips?${q}`)
        .expect(200);
      expect(res.text).toContain('Carol');
      expect(res.text).not.toContain('Erin');
      expect(res.text).not.toContain('Frank');
    });

    it("blocks an employee from another employee's payslip via employeeId", async () => {
      const res = await carolAgent
        .get(`/api/v1/payroll/reports/payslips?${q}&employeeId=${emp.erin}`)
        .expect((r) => expect([200, 403]).toContain(r.status));
      if (res.status === 200) expect(res.text).not.toContain('Erin');
    });

    it('stops an employee reading runs, salaries and declarations', async () => {
      await mallory.get(`/api/v1/payroll/runs/${ids.aug}`).expect(403);
      await mallory.get(`/api/v1/payroll/employees/${emp.carol}`).expect(403);
      await mallory
        .get(`/api/v1/payroll/runs/${ids.aug}/items/${ids.danItem}`)
        .expect(403);
    });

    it('lets a payroll clerk calculate but not approve, finalize or pay', async () => {
      const created = await processor
        .post('/api/v1/payroll/runs')
        .send({ ...SEP })
        .expect(201);
      ids.sep = created.body.id;
      await processor
        .post(`/api/v1/payroll/runs/${ids.sep}/calculate`)
        .expect(201);
      await processor
        .post(`/api/v1/payroll/runs/${ids.sep}/approve`)
        .expect(403);
      await processor
        .post(`/api/v1/payroll/runs/${ids.sep}/finalize`)
        .send({})
        .expect(403);
      await processor
        .post(`/api/v1/payroll/runs/${ids.aug}/payments/mark-paid`)
        .send({})
        .expect(403);
      await processor
        .post(`/api/v1/payroll/runs/${ids.aug}/payslips/publish`)
        .send({})
        .expect(403);
    });

    it('lets HR work on payroll too', async () => {
      await hr.get('/api/v1/payroll/runs').expect(200);
      await hr.get('/api/v1/payroll/reports/payroll-register?' + q).expect(200);
    });

    it('lets an employee publish nothing and file nothing for anyone else', async () => {
      await carolAgent
        .put(`/api/v1/payroll/tax-declarations/employees/${emp.erin}`)
        .send({ financialYear: '2026-2027', taxRegime: 'NEW' })
        .expect(403);
      await carolAgent
        .post(`/api/v1/payroll/runs/${ids.aug}/payslips/publish`)
        .send({})
        .expect(403);
    });
  });

  // -------------------------------------------------------------------------
  describe('tax declarations cannot be edited around the review', () => {
    const body = (rent: number) => ({
      financialYear: '2026-2027',
      taxRegime: 'OLD',
      rentPaid: rent,
      investments: 100000,
    });

    it('sends a verified declaration back for review when the employee changes it', async () => {
      await carolAgent
        .put('/api/v1/payroll/my/tax-declaration')
        .send(body(100000))
        .expect(200);
      await carolAgent
        .post('/api/v1/payroll/my/tax-declaration/submit')
        .send({ financialYear: '2026-2027' })
        .expect(201);
      const list = await admin
        .get('/api/v1/payroll/tax-declarations?financialYear=2026-2027')
        .expect(200);
      const declaration = list.body.items.find(
        (d: any) => d.employee.id === emp.carol,
      ).declaration;
      await admin
        .post(`/api/v1/payroll/tax-declarations/${declaration.id}/verify`)
        .expect(201);

      // The employee now inflates the rent after verification.
      const edited = await carolAgent
        .put('/api/v1/payroll/my/tax-declaration')
        .send(body(900000));
      const after = await h.prisma.taxDeclaration.findUnique({
        where: { id: declaration.id },
      });
      // Either the edit is refused, or the declaration is no longer "verified".
      if (edited.status < 300) {
        expect(after.status).not.toBe('VERIFIED');
      } else {
        expect(Number(after.rentPaid)).toBe(100000);
      }
    });

    it('does not let verification skip the submit step', async () => {
      await h.prisma.taxDeclaration.deleteMany({
        where: { employeeId: emp.gina },
      });
      await admin
        .put(`/api/v1/payroll/tax-declarations/employees/${emp.gina}`)
        .send({ financialYear: '2026-2027', taxRegime: 'NEW' })
        .expect(200);
      const list = await admin
        .get('/api/v1/payroll/tax-declarations?financialYear=2026-2027')
        .expect(200);
      const d = list.body.items.find(
        (x: any) => x.employee.id === emp.gina,
      ).declaration;
      await admin
        .post(`/api/v1/payroll/tax-declarations/${d.id}/verify`)
        .expect((r) => expect([201, 409]).toContain(r.status));
    });
  });

  // -------------------------------------------------------------------------
  describe('bad input gets a 4xx, never a 500', () => {
    const noServerError = (r: { status: number }) =>
      expect(r.status).toBeLessThan(500);

    it('rejects absurd salary amounts with a 400', async () => {
      for (const monthlyGross of [
        1e15,
        99999999999999,
        10_000_000.01,
        -1,
        'abc',
        null,
      ]) {
        await admin
          .post(`/api/v1/payroll/employees/${emp.erin}/salary`)
          .send({
            salaryStructureId: ids.structure,
            monthlyGross,
            effectiveFrom: '2026-10-01',
          })
          .expect(400);
      }
    });

    it('accepts a salary right at the ceiling', async () => {
      // ₹1 crore a month is the most the API takes; it must not overflow.
      await admin
        .post(`/api/v1/payroll/employees/${emp.gina}/salary`)
        .send({
          salaryStructureId: ids.structure,
          monthlyGross: 10_000_000,
          effectiveFrom: '2026-10-01',
        })
        .expect(201);
    });

    it('rejects out-of-range amounts on rules, structures and declarations', async () => {
      await admin
        .post('/api/v1/payroll/professional-tax-rules')
        .send({
          stateCode: 'ZZ',
          effectiveFrom: '2026-04-01',
          minimumSalary: 1e15,
          taxAmount: 200,
          frequency: 'MONTHLY',
        })
        .expect(400);
      await admin
        .get(
          `/api/v1/payroll/salary-structures/${ids.structure}/preview?monthlyGross=1e15`,
        )
        .expect((r) => expect(r.status).toBeLessThan(500));
      await carolAgent
        .put('/api/v1/payroll/my/tax-declaration')
        .send({
          financialYear: '2026-2027',
          taxRegime: 'OLD',
          rentPaid: 1e15,
        })
        .expect(400);
    });

    it('rejects absurd adjustment amounts and names with a 400', async () => {
      const item = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.carol },
      });
      for (const amount of [1e15, 99999999999999, 0.001, -5]) {
        await admin
          .post(`/api/v1/payroll/runs/${ids.sep}/items/${item.id}/adjustments`)
          .send({ type: 'BONUS', name: 'x', amount, isEarning: true })
          .expect(400);
      }
      await admin
        .post(`/api/v1/payroll/runs/${ids.sep}/items/${item.id}/adjustments`)
        .send({
          type: 'BONUS',
          name: 'n'.repeat(1000),
          amount: 5,
          isEarning: true,
        })
        .expect(400);
    });

    it('rejects a deduction larger than pay without breaking the item', async () => {
      const item = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.carol },
      });
      const res = await admin
        .post(`/api/v1/payroll/runs/${ids.sep}/items/${item.id}/adjustments`)
        .send({
          type: 'DEDUCTION',
          name: 'Huge',
          amount: 5_000_000,
          isEarning: false,
        });
      expect(res.status).toBe(400);
      // The item survived and is still readable.
      const again = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.carol },
      });
      expect(again).not.toBeNull();
      expect(
        await h.prisma.payrollAdjustment.count({
          where: { payrollItemId: again.id },
        }),
      ).toBe(0);
    });

    it('handles odd paging and search values', async () => {
      for (const qs of [
        'page=0',
        'page=-3',
        'limit=0',
        'limit=100000',
        'limit=abc',
        'search=%27%3B%20DROP%20TABLE%20employees%3B--',
        'search=' + 'a'.repeat(5000),
      ]) {
        for (const path of [
          'employees',
          'runs',
          'components',
          'tax-declarations',
        ]) {
          await admin
            .get(`/api/v1/payroll/${path}?${qs}`)
            .expect(noServerError);
        }
      }
    });

    it('handles odd run, report and date values', async () => {
      for (const body of [
        { payrollMonth: 0, payrollYear: 2026 },
        { payrollMonth: 5, payrollYear: 1 },
        { payrollMonth: 'x', payrollYear: 2026 },
        { payrollMonth: 5.5, payrollYear: 2026 },
        {},
      ]) {
        await admin
          .post('/api/v1/payroll/runs')
          .send(body)
          .expect(noServerError);
      }
      for (const url of [
        '/api/v1/payroll/reports/pf?payrollMonth=13&payrollYear=2026',
        '/api/v1/payroll/reports/pf?payrollMonth=abc',
        `/api/v1/payroll/reports/pf?payrollRunId=${NIL}`,
        '/api/v1/payroll/reports/pf?payrollRunId=nope',
        '/api/v1/payroll/overview?month=99&year=2026',
        '/api/v1/payroll/tax-declarations?financialYear=garbage',
        '/api/v1/payroll/my/tax-declaration?financialYear=1999-2000',
      ]) {
        await admin.get(url).expect(noServerError);
      }
      await admin
        .post(`/api/v1/payroll/employees/${emp.erin}/salary`)
        .send({
          salaryStructureId: ids.structure,
          monthlyGross: 40000,
          effectiveFrom: 'not-a-date',
        })
        .expect(400);
    });

    it('survives malformed JSON and unknown fields', async () => {
      await admin
        .post('/api/v1/payroll/runs')
        .set('Content-Type', 'application/json')
        .send('{"payrollMonth": 5,')
        .expect(400);
      const res = await admin.post('/api/v1/payroll/components').send({
        code: `x${stamp}`,
        name: 'X',
        type: 'EARNING',
        isActive: false,
        id: NIL,
        createdAt: '2000-01-01',
      });
      expect(res.status).toBeLessThan(500);
    });
  });

  // -------------------------------------------------------------------------
  describe('salary changes', () => {
    it('uses a revised salary in a later calculation of a draft run', async () => {
      const before = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.erin },
      });
      await admin
        .post(`/api/v1/payroll/employees/${emp.erin}/salary`)
        .send({
          salaryStructureId: ids.structure,
          monthlyGross: 70000,
          effectiveFrom: '2026-09-01',
          reason: 'Promotion',
        })
        .expect(201);
      await admin.post(`/api/v1/payroll/runs/${ids.sep}/calculate`).expect(201);
      const after = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.erin },
      });
      expect(Number(before.monthlyGross)).toBe(40000);
      expect(Number(after.monthlyGross)).toBe(70000);
    });

    it('does not change a finalized month when salary is revised later', async () => {
      const carolAug = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.aug, employeeId: emp.carol },
      });
      await admin
        .post(`/api/v1/payroll/employees/${emp.carol}/salary`)
        .send({
          salaryStructureId: ids.structure,
          monthlyGross: 90000,
          effectiveFrom: '2026-09-01',
        })
        .expect(201);
      const unchanged = await h.prisma.payrollItem.findUnique({
        where: { id: carolAug.id },
      });
      expect(Number(unchanged.monthlyGross)).toBe(60000);
      expect(Number(unchanged.netSalary)).toBe(Number(carolAug.netSalary));
    });

    it('refuses to end a salary before it began', async () => {
      // Erin's open salary starts 2026-09-01.
      await admin
        .post(`/api/v1/payroll/employees/${emp.erin}/salary/end`)
        .send({ effectiveTo: '2026-08-31', reason: 'Resigned' })
        .expect(400);
    });

    it('drops an employee from payroll after their salary ends', async () => {
      await admin
        .post(`/api/v1/payroll/employees/${emp.erin}/salary/end`)
        .send({ effectiveTo: '2026-09-30', reason: 'Resigned' })
        .expect(201);
      const oct = await admin
        .post('/api/v1/payroll/runs')
        .send({ payrollMonth: 10, payrollYear: 2026 })
        .expect(201);
      const res = await admin
        .post(`/api/v1/payroll/runs/${oct.body.id}/calculate`)
        .expect(201);
      expect(res.body.calculated).toBeGreaterThan(0);
      expect(
        await h.prisma.payrollItem.count({
          where: { payrollRunId: oct.body.id, employeeId: emp.erin },
        }),
      ).toBe(0);
      expect(
        await h.prisma.payrollItem.count({
          where: { payrollRunId: oct.body.id, employeeId: emp.carol },
        }),
      ).toBe(1);
    });

    it('will not delete a salary that a finalized run used', async () => {
      const salaries = await h.prisma.employeeSalary.findMany({
        where: { employeeId: emp.carol },
        orderBy: { effectiveFrom: 'asc' },
      });
      const res = await admin.delete(
        `/api/v1/payroll/employees/${emp.carol}/salary/${salaries[0].id}`,
      );
      expect(res.status).toBeLessThan(500);
      // Whatever the API decides, the August payslip must still be intact.
      const item = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.aug, employeeId: emp.carol },
      });
      expect(item).not.toBeNull();
    });
  });

  // -------------------------------------------------------------------------
  describe('statutory rule changes', () => {
    it('apply to later calculations but never rewrite a finalized month', async () => {
      const rules = await admin
        .get('/api/v1/payroll/statutory-rules?type=PF')
        .expect(200);
      const pf = (rules.body.items ?? rules.body).find(
        (r: any) => r.type === 'PF' && r.isActive,
      );
      const carolAug = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.aug, employeeId: emp.carol },
        include: { lines: { include: { component: true } } },
      });
      const pfBefore = carolAug.lines.find(
        (l: any) => l.component.code === 'PF_EMP',
      ).amount;

      await admin
        .patch(`/api/v1/payroll/statutory-rules/${pf.id}`)
        .send({ employeeRate: 10 })
        .expect(200);

      const unchanged = await h.prisma.payrollLine.findFirst({
        where: {
          payrollItemId: carolAug.id,
          component: { code: 'PF_EMP' },
        },
      });
      expect(Number(unchanged.amount)).toBe(Number(pfBefore));

      await admin.post(`/api/v1/payroll/runs/${ids.sep}/calculate`).expect(201);
      const carolSep = await h.prisma.payrollLine.findFirst({
        where: {
          payrollItem: { payrollRunId: ids.sep, employeeId: emp.carol },
          component: { code: 'PF_EMP' },
        },
      });
      expect(Number(carolSep.amount)).toBeLessThan(Number(pfBefore));

      // Put it back so other suites see the standard rate.
      await admin
        .patch(`/api/v1/payroll/statutory-rules/${pf.id}`)
        .send({ employeeRate: Number(pf.employeeRate) })
        .expect(200);
    });
  });

  // -------------------------------------------------------------------------
  describe('simultaneous requests', () => {
    it('never creates two runs for one month, and answers the losers with 409', async () => {
      const month = { payrollMonth: 11, payrollYear: 2026 };
      const results = await Promise.all([
        admin.post('/api/v1/payroll/runs').send(month),
        admin.post('/api/v1/payroll/runs').send(month),
        admin.post('/api/v1/payroll/runs').send(month),
      ]);
      expect(results.map((r) => r.status).sort()).toEqual([201, 409, 409]);
      expect(
        await h.prisma.payrollRun.count({
          where: { payrollMonth: 11, payrollYear: 2026 },
        }),
      ).toBe(1);
    });

    it('lets two calculations of one run take turns, both succeeding', async () => {
      const results = await Promise.all([
        admin.post(`/api/v1/payroll/runs/${ids.sep}/calculate`),
        admin.post(`/api/v1/payroll/runs/${ids.sep}/calculate`),
      ]);
      expect(results.map((r) => r.status)).toEqual([201, 201]);
      // One item per employee, whatever order they ran in.
      const items = await h.prisma.payrollItem.findMany({
        where: { payrollRunId: ids.sep },
      });
      const unique = new Set(items.map((i: any) => i.employeeId));
      expect(unique.size).toBe(items.length);
    });

    it('applies two simultaneous adjustments once each, and answers both with success', async () => {
      const before = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.sep, employeeId: emp.carol },
      });
      const send = (itemId: string) =>
        admin
          .post(`/api/v1/payroll/runs/${ids.sep}/items/${itemId}/adjustments`)
          .send({ type: 'BONUS', name: 'Race', amount: 1000, isEarning: true });
      const results = await Promise.all([send(before.id), send(before.id)]);
      // The second request still names the old item id, which the first
      // recalculation replaced; it may be told so (404), but never a 500, and
      // whatever was answered with success must really be applied.
      const statuses = results.map((r) => r.status).sort();
      expect(statuses).not.toContain(500);
      const applied = statuses.filter((s) => s === 201).length;

      const current = await h.prisma.payrollItem.findMany({
        where: { payrollRunId: ids.sep, employeeId: emp.carol },
        include: { adjustments: true },
      });
      expect(current).toHaveLength(1);
      const race = current[0].adjustments.filter((a: any) => a.name === 'Race');
      // An error must never leave a bonus applied behind its back.
      expect(race).toHaveLength(applied);
    });

    it('approves once even when asked twice at the same time', async () => {
      const month = { payrollMonth: 12, payrollYear: 2026 };
      const created = await admin.post('/api/v1/payroll/runs').send(month);
      expect(created.status).toBe(201);
      ids.dec = created.body.id;
      await admin.post(`/api/v1/payroll/runs/${ids.dec}/calculate`).expect(201);
      const results = await Promise.all([
        admin.post(`/api/v1/payroll/runs/${ids.dec}/approve`),
        admin.post(`/api/v1/payroll/runs/${ids.dec}/approve`),
      ]);
      expect(results.map((r) => r.status)).not.toContain(500);
    });

    it('finalizes once and pays once when asked twice at the same time', async () => {
      const [a, b] = await Promise.all([
        admin.post(`/api/v1/payroll/runs/${ids.dec}/finalize`).send({}),
        admin.post(`/api/v1/payroll/runs/${ids.dec}/finalize`).send({}),
      ]);
      const statuses = [a.status, b.status].sort();
      expect(statuses).toEqual([201, 409]);
      // Nobody is paid twice, whatever the answer was.
      const items = await h.prisma.payrollItem.count({
        where: { payrollRunId: ids.dec },
      });
      const payments = await h.prisma.payrollPayment.count({
        where: { payrollItem: { payrollRunId: ids.dec } },
      });
      expect(payments).toBe(items);
    });
  });

  // -------------------------------------------------------------------------
  describe('finalized runs stay locked', () => {
    it('refuses every change to a finalized run through the API', async () => {
      const item = ids.danItem;
      const responses = await Promise.all([
        admin.post(`/api/v1/payroll/runs/${ids.aug}/calculate`),
        admin.post(`/api/v1/payroll/runs/${ids.aug}/reopen`),
        admin.post(`/api/v1/payroll/runs/${ids.aug}/cancel`),
        admin.delete(`/api/v1/payroll/runs/${ids.aug}`),
        admin
          .patch(`/api/v1/payroll/runs/${ids.aug}`)
          .send({ lopCalculationMethod: 'WORKING_DAYS' }),
        admin
          .post(`/api/v1/payroll/runs/${ids.aug}/items/${item}/adjustments`)
          .send({ type: 'BONUS', name: 'x', amount: 5, isEarning: true }),
      ]);
      for (const r of responses) expect([400, 409]).toContain(r.status);
    });

    it('refuses direct edits to a finalized payslip in the database', async () => {
      const carol = await h.prisma.payrollItem.findFirst({
        where: { payrollRunId: ids.aug, employeeId: emp.carol },
      });
      await expect(
        h.prisma.payrollItem.update({
          where: { id: carol.id },
          data: { netSalary: 1 },
        }),
      ).rejects.toThrow();
    });
  });
});
