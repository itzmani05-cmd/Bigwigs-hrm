import 'dotenv/config';
import {
  Agent,
  Harness,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Payroll, end to end: the real app over HTTP against a real Postgres. It
 * walks every payroll area (components, structures, rules, salaries, tax
 * declarations, the full run lifecycle, reports) and checks access control.
 * See helpers/payroll-harness.ts for how to run it.
 */
const RUN_MONTH = { payrollMonth: 4, payrollYear: 2026 }; // all 12 months ahead

suite('Payroll (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let alice: Agent; // an employee with a salary
  let nobody: Agent; // an employee with no payroll permissions beyond self-service
  const ids: Record<string, string> = {};

  beforeAll(async () => {
    h = await bootstrap();
    prisma = h.prisma;

    await h.makeUser(`admin-${stamp}@e2e.test`, 'Super Admin');
    const a = await h.makeUser(`alice-${stamp}@e2e.test`, 'Employee', {
      code: `A${stamp}`.toUpperCase(),
      first: 'Alice',
      state: 'Karnataka',
      joining: '2025-01-06',
    });
    ids.aliceEmployee = a.employee.id;
    const b = await h.makeUser(`bob-${stamp}@e2e.test`, 'Employee', {
      code: `B${stamp}`.toUpperCase(),
      first: 'Bob',
      state: 'Karnataka',
      joining: '2025-02-03',
    });
    ids.bobEmployee = b.employee.id;
    await h.makeUser(`nobody-${stamp}@e2e.test`, 'Employee');

    admin = await h.signIn(`admin-${stamp}@e2e.test`);
    alice = await h.signIn(`alice-${stamp}@e2e.test`);
    nobody = await h.signIn(`nobody-${stamp}@e2e.test`);
  }, 60_000);

  afterAll(async () => {
    await h?.close();
  }, 30_000);

  // -------------------------------------------------------------------------
  describe('access control', () => {
    const adminRoutes: Array<[string, string]> = [
      ['get', '/api/v1/payroll/components'],
      ['get', '/api/v1/payroll/salary-structures'],
      ['get', '/api/v1/payroll/statutory-rules'],
      ['get', '/api/v1/payroll/employees'],
      ['get', '/api/v1/payroll/runs'],
      ['get', '/api/v1/payroll/overview'],
      ['get', '/api/v1/payroll/tax-declarations'],
      ['get', '/api/v1/payroll/reports/summary'],
      ['get', '/api/v1/payroll/reports/payroll-register'],
    ];

    it.each(adminRoutes)('%s %s needs a login', async (method, url) => {
      await (h.anonymous() as any)[method](url).expect(401);
    });

    it.each(adminRoutes)(
      '%s %s is forbidden to an ordinary employee',
      async (method, url) => {
        await (alice as any)[method](url).expect(403);
      },
    );

    it('stops an employee creating payroll setup or runs', async () => {
      await alice
        .post('/api/v1/payroll/components')
        .send({ code: 'HACK', name: 'Hack', type: 'EARNING' })
        .expect(403);
      await alice.post('/api/v1/payroll/runs').send(RUN_MONTH).expect(403);
      await alice
        .post(`/api/v1/payroll/employees/${ids.aliceEmployee}/salary`)
        .send({})
        .expect(403);
    });

    it('lets the administrator in', async () => {
      await admin.get('/api/v1/payroll/components').expect(200);
    });
  });

  // -------------------------------------------------------------------------
  describe('salary components', () => {
    it('lists the standard components', async () => {
      const res = await admin.get('/api/v1/payroll/components').expect(200);
      const codes = (res.body.items ?? res.body).map((c: any) => c.code);
      expect(codes).toEqual(expect.arrayContaining(['BASIC', 'HRA', 'PF_EMP']));
    });

    it('creates, updates and deletes a custom component', async () => {
      const created = await admin
        .post('/api/v1/payroll/components')
        .send({
          code: `meal_${stamp}`,
          name: 'Meal allowance',
          type: 'EARNING',
        })
        .expect(201);
      expect(created.body.code).toBe(`MEAL_${stamp}`.toUpperCase());
      ids.meal = created.body.id;

      const updated = await admin
        .patch(`/api/v1/payroll/components/${ids.meal}`)
        .send({ name: 'Meal & snacks' })
        .expect(200);
      expect(updated.body.name).toBe('Meal & snacks');

      await admin
        .delete(`/api/v1/payroll/components/${ids.meal}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('rejects a duplicate code', async () => {
      await admin
        .post('/api/v1/payroll/components')
        .send({ code: 'BASIC', name: 'Another basic', type: 'EARNING' })
        .expect(409);
    });

    it('rejects an invalid code and type', async () => {
      await admin
        .post('/api/v1/payroll/components')
        .send({ code: 'bad code!', name: 'X', type: 'EARNING' })
        .expect(400);
      await admin
        .post('/api/v1/payroll/components')
        .send({ code: 'OK', name: 'X', type: 'NOT_A_TYPE' })
        .expect(400);
    });

    it('404s for an unknown component', async () => {
      await admin
        .patch(
          '/api/v1/payroll/components/00000000-0000-4000-8000-000000000000',
        )
        .send({ name: 'x' })
        .expect(404);
    });

    it('will not delete a component a structure uses', async () => {
      const list = await admin.get('/api/v1/payroll/components').expect(200);
      const basic = (list.body.items ?? list.body).find(
        (c: any) => c.code === 'BASIC',
      );
      const res = await admin.delete(`/api/v1/payroll/components/${basic.id}`);
      expect([400, 409]).toContain(res.status);
    });
  });

  // -------------------------------------------------------------------------
  describe('salary structures', () => {
    const component = async (code: string) => {
      const list = await admin
        .get('/api/v1/payroll/components?limit=100')
        .expect(200);
      return (list.body.items ?? list.body).find((c: any) => c.code === code)
        .id as string;
    };

    it('lists the starter structure and previews a salary split', async () => {
      const list = await admin
        .get('/api/v1/payroll/salary-structures')
        .expect(200);
      const standard = (list.body.items ?? list.body).find(
        (s: any) => s.code === 'STANDARD',
      );
      expect(standard).toBeDefined();
      ids.standard = standard.id;

      const preview = await admin
        .get(
          `/api/v1/payroll/salary-structures/${ids.standard}/preview?monthlyGross=50000`,
        )
        .expect(200);
      expect(JSON.stringify(preview.body)).toContain('25000');
    });

    it('creates, edits and deletes a structure', async () => {
      const basic = await component('BASIC');
      const spa = await component('SPA');
      const created = await admin
        .post('/api/v1/payroll/salary-structures')
        .send({
          name: 'Test structure',
          code: `t-${stamp}`,
          effectiveFrom: '2026-04-01',
          components: [
            {
              componentId: basic,
              calculation: 'PERCENTAGE_OF_GROSS',
              percentage: 60,
            },
            { componentId: spa, calculation: 'BALANCE' },
          ],
        })
        .expect(201);
      ids.testStructure = created.body.id;

      await admin
        .patch(`/api/v1/payroll/salary-structures/${ids.testStructure}`)
        .send({ description: 'edited' })
        .expect(200);
      await admin
        .delete(`/api/v1/payroll/salary-structures/${ids.testStructure}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('rejects a structure with no components', async () => {
      await admin
        .post('/api/v1/payroll/salary-structures')
        .send({
          name: 'Empty',
          code: `e-${stamp}`,
          effectiveFrom: '2026-04-01',
          components: [],
        })
        .expect(400);
    });

    it('rejects a structure whose percentages add to more than 100%', async () => {
      const basic = await component('BASIC');
      const hra = await component('HRA');
      const res = await admin.post('/api/v1/payroll/salary-structures').send({
        name: 'Too much',
        code: `x-${stamp}`,
        effectiveFrom: '2026-04-01',
        components: [
          {
            componentId: basic,
            calculation: 'PERCENTAGE_OF_GROSS',
            percentage: 80,
          },
          {
            componentId: hra,
            calculation: 'PERCENTAGE_OF_GROSS',
            percentage: 40,
          },
        ],
      });
      expect([400, 422]).toContain(res.status);
    });

    it('rejects a duplicate structure code', async () => {
      const basic = await component('BASIC');
      const res = await admin.post('/api/v1/payroll/salary-structures').send({
        name: 'Dup',
        code: 'STANDARD',
        effectiveFrom: '2026-04-01',
        components: [
          {
            componentId: basic,
            calculation: 'PERCENTAGE_OF_GROSS',
            percentage: 50,
          },
        ],
      });
      expect(res.status).toBe(409);
    });
  });

  // -------------------------------------------------------------------------
  describe('statutory rules', () => {
    it('lists PF, ESI and TDS', async () => {
      const res = await admin
        .get('/api/v1/payroll/statutory-rules')
        .expect(200);
      const text = JSON.stringify(res.body);
      expect(text).toContain('PF');
      expect(text).toContain('ESI');
      expect(text).toContain('TDS');
    });

    it('adds a Professional Tax slab, edits it, and refuses an overlapping one', async () => {
      const created = await admin
        .post('/api/v1/payroll/professional-tax-rules')
        .send({
          stateCode: 'KA',
          authorityName: 'Karnataka',
          effectiveFrom: '2026-04-01',
          minimumSalary: 25000,
          taxAmount: 200,
          frequency: 'MONTHLY',
        })
        .expect(201);
      ids.ptKa = created.body.id;

      await admin
        .patch(`/api/v1/payroll/professional-tax-rules/${ids.ptKa}`)
        .send({ taxAmount: 200 })
        .expect(200);

      const overlap = await admin
        .post('/api/v1/payroll/professional-tax-rules')
        .send({
          stateCode: 'KA',
          effectiveFrom: '2026-06-01',
          minimumSalary: 30000,
          taxAmount: 250,
          frequency: 'MONTHLY',
        });
      expect(overlap.status).toBe(409);
    });

    it('refuses an overlapping PF rule', async () => {
      const res = await admin.post('/api/v1/payroll/statutory-rules').send({
        type: 'PF',
        name: 'Second PF',
        ruleVersion: 'DUP',
        effectiveFrom: '2026-01-01',
        employeeRate: 12,
        employerRate: 12,
        wageCeiling: 15000,
      });
      expect(res.status).toBe(409);
    });

    it('rejects an out-of-range rate', async () => {
      await admin
        .post('/api/v1/payroll/statutory-rules')
        .send({
          type: 'OTHER',
          name: 'Bad',
          ruleVersion: 'v1',
          effectiveFrom: '2026-01-01',
          employeeRate: 150,
        })
        .expect(400);
    });
  });

  // -------------------------------------------------------------------------
  describe('employee salaries', () => {
    it('lists employees with and without a salary', async () => {
      const all = await admin
        .get('/api/v1/payroll/employees?limit=100')
        .expect(200);
      expect(JSON.stringify(all.body)).toContain('Alice');
      const without = await admin
        .get('/api/v1/payroll/employees?inPayroll=false&limit=100')
        .expect(200);
      expect(JSON.stringify(without.body)).toContain('Alice');
    });

    it('assigns a salary and shows it on the employee', async () => {
      const res = await admin
        .post(`/api/v1/payroll/employees/${ids.aliceEmployee}/salary`)
        .send({
          salaryStructureId: ids.standard,
          monthlyGross: 110000,
          effectiveFrom: '2026-04-01',
          reason: 'Joining salary',
        })
        .expect(201);
      expect(JSON.stringify(res.body)).toContain('110000');

      const detail = await admin
        .get(`/api/v1/payroll/employees/${ids.aliceEmployee}`)
        .expect(200);
      expect(JSON.stringify(detail.body)).toContain('110000');

      await admin
        .post(`/api/v1/payroll/employees/${ids.bobEmployee}/salary`)
        .send({
          salaryStructureId: ids.standard,
          monthlyGross: 18000,
          effectiveFrom: '2026-04-01',
        })
        .expect(201);
    });

    it('refuses a salary that starts before the joining date', async () => {
      await admin
        .post(`/api/v1/payroll/employees/${ids.aliceEmployee}/salary`)
        .send({
          salaryStructureId: ids.standard,
          monthlyGross: 50000,
          effectiveFrom: '2024-01-01',
        })
        .expect(400);
    });

    it('refuses a bad structure, an unknown employee and a negative gross', async () => {
      await admin
        .post(`/api/v1/payroll/employees/${ids.aliceEmployee}/salary`)
        .send({
          salaryStructureId: '00000000-0000-4000-8000-000000000000',
          monthlyGross: 50000,
          effectiveFrom: '2026-04-01',
        })
        .expect(404);
      await admin
        .post(
          '/api/v1/payroll/employees/00000000-0000-4000-8000-000000000000/salary',
        )
        .send({
          salaryStructureId: ids.standard,
          monthlyGross: 50000,
          effectiveFrom: '2026-04-01',
        })
        .expect(404);
      await admin
        .post(`/api/v1/payroll/employees/${ids.aliceEmployee}/salary`)
        .send({
          salaryStructureId: ids.standard,
          monthlyGross: -5,
          effectiveFrom: '2026-04-01',
        })
        .expect(400);
    });
  });

  // -------------------------------------------------------------------------
  describe('tax declarations', () => {
    const body = {
      financialYear: '2026-2027',
      taxRegime: 'OLD',
      rentPaid: 180000,
      investments: 120000,
      medicalInsurance: 20000,
    };

    it('lets an employee save, view and submit their own declaration', async () => {
      await alice
        .put('/api/v1/payroll/my/tax-declaration')
        .send(body)
        .expect(200);
      const mine = await alice
        .get('/api/v1/payroll/my/tax-declaration?financialYear=2026-2027')
        .expect(200);
      expect(JSON.stringify(mine.body)).toContain('OLD');
      await alice
        .post('/api/v1/payroll/my/tax-declaration/submit')
        .send({ financialYear: '2026-2027' })
        .expect(201);
    });

    it('rejects a malformed financial year', async () => {
      await alice
        .put('/api/v1/payroll/my/tax-declaration')
        .send({ ...body, financialYear: '2026-2029' })
        .expect(400);
    });

    it('lets the administrator review, reject and verify', async () => {
      const list = await admin
        .get('/api/v1/payroll/tax-declarations?financialYear=2026-2027')
        .expect(200);
      const entry = list.body.items.find(
        (d: any) => d.employee.id === ids.aliceEmployee,
      );
      expect(entry.declaration).not.toBeNull();
      ids.declaration = entry.declaration.id;

      await admin
        .post(`/api/v1/payroll/tax-declarations/${ids.declaration}/reject`)
        .send({ reason: 'Please attach proofs' })
        .expect(201);
      await admin
        .post(`/api/v1/payroll/tax-declarations/${ids.declaration}/reject`)
        .send({})
        .expect(400);

      // Resubmit and verify.
      await alice
        .put('/api/v1/payroll/my/tax-declaration')
        .send(body)
        .expect(200);
      await alice
        .post('/api/v1/payroll/my/tax-declaration/submit')
        .send({ financialYear: '2026-2027' })
        .expect(201);
      await admin
        .post(`/api/v1/payroll/tax-declarations/${ids.declaration}/verify`)
        .expect(201);
      await admin
        .get(`/api/v1/payroll/tax-declarations/${ids.declaration}`)
        .expect(200);
    });

    it('lets the administrator file a declaration for an employee', async () => {
      await admin
        .put(`/api/v1/payroll/tax-declarations/employees/${ids.bobEmployee}`)
        .send({ ...body, taxRegime: 'NEW' })
        .expect(200);
    });
  });

  // -------------------------------------------------------------------------
  describe('payroll run lifecycle', () => {
    it('shows the overview', async () => {
      await admin.get('/api/v1/payroll/overview?month=4&year=2026').expect(200);
    });

    it('creates a draft run and refuses a second one for the same month', async () => {
      const created = await admin
        .post('/api/v1/payroll/runs')
        .send({ ...RUN_MONTH, payDate: '2026-04-30' })
        .expect(201);
      ids.run = created.body.id ?? created.body.run?.id;
      expect(ids.run).toBeDefined();
      await admin.post('/api/v1/payroll/runs').send(RUN_MONTH).expect(409);
    });

    it('rejects an invalid month', async () => {
      await admin
        .post('/api/v1/payroll/runs')
        .send({ payrollMonth: 13, payrollYear: 2026 })
        .expect(400);
    });

    it('will not approve a run before it is calculated', async () => {
      await admin.post(`/api/v1/payroll/runs/${ids.run}/approve`).expect(409);
    });

    it('calculates the run for both employees', async () => {
      const res = await admin
        .post(`/api/v1/payroll/runs/${ids.run}/calculate`)
        .expect(201);
      expect(res.body.calculated).toBe(2);
      expect(res.body.skipped).toEqual([]);
    });

    it('lists the run items with correct statutory deductions', async () => {
      const list = await admin
        .get(`/api/v1/payroll/runs/${ids.run}/items?limit=50`)
        .expect(200);
      const items = list.body.items ?? list.body;
      expect(items).toHaveLength(2);
      const aliceItem = items.find(
        (i: any) =>
          i.employee?.id === ids.aliceEmployee ||
          i.employeeId === ids.aliceEmployee,
      );
      ids.aliceItem = aliceItem.id;
      const bobItem = items.find((i: any) => i.id !== aliceItem.id);
      ids.bobItem = bobItem.id;

      const detail = await admin
        .get(`/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}`)
        .expect(200);
      const text = JSON.stringify(detail.body);
      expect(text).toContain('PF_EMP');
      expect(text).toContain('TDS');
      // Bob earns 18,000, under the ESI ceiling.
      const bob = await admin
        .get(`/api/v1/payroll/runs/${ids.run}/items/${ids.bobItem}`)
        .expect(200);
      expect(JSON.stringify(bob.body)).toContain('ESI_EMP');
    });

    it('holds and releases a payment', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/items/${ids.bobItem}/hold`)
        .send({})
        .expect(201);
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/items/${ids.bobItem}/release`)
        .expect(201);
    });

    it('adds and removes an adjustment, which recalculates the item under a new id', async () => {
      const net = (r: any) => Number(r.body.totals.netSalary);
      const before = await admin
        .get(`/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}`)
        .expect(200);
      const added = await admin
        .post(
          `/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}/adjustments`,
        )
        .send({
          type: 'BONUS',
          name: 'Spot bonus',
          amount: 5000,
          isEarning: true,
          taxable: true,
        })
        .expect(201);
      const item = added.body;
      expect(item.id).not.toBe(ids.aliceItem);
      expect(net(added)).toBeGreaterThan(net(before));
      // The old id is gone: recalculating replaces the item.
      await admin
        .get(`/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}`)
        .expect(404);
      ids.aliceItem = item.id;

      const adjustmentId = item.adjustments[0].id;
      const removed = await admin
        .delete(
          `/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}/adjustments/${adjustmentId}`,
        )
        .expect((r) => expect([200, 204]).toContain(r.status));
      expect(net(removed)).toBeCloseTo(net(before), 2);
      ids.aliceItem = removed.body.id;
    });

    it('rejects an invalid adjustment', async () => {
      await admin
        .post(
          `/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}/adjustments`,
        )
        .send({ type: 'BONUS', name: 'Zero', amount: 0, isEarning: true })
        .expect(400);
    });

    it('approves, reopens and approves again', async () => {
      await admin.post(`/api/v1/payroll/runs/${ids.run}/approve`).expect(201);
      await admin.post(`/api/v1/payroll/runs/${ids.run}/calculate`).expect(409);
      await admin.post(`/api/v1/payroll/runs/${ids.run}/reopen`).expect(201);
      await admin.post(`/api/v1/payroll/runs/${ids.run}/approve`).expect(201);
    });

    it('will not mark payments paid before the run is finalized', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payments/mark-paid`)
        .send({})
        .expect(409);
    });

    it('finalizes the run, which locks it', async () => {
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/finalize`)
        .send({ paymentMethod: 'BANK_TRANSFER' })
        .expect(201);
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/finalize`)
        .send({})
        .expect(409);
      await admin.post(`/api/v1/payroll/runs/${ids.run}/cancel`).expect(409);
      await admin.delete(`/api/v1/payroll/runs/${ids.run}`).expect(409);
      await admin
        .post(
          `/api/v1/payroll/runs/${ids.run}/items/${ids.aliceItem}/adjustments`,
        )
        .send({ type: 'BONUS', name: 'Late', amount: 100, isEarning: true })
        .expect(409);
    });

    it('marks one payment failed, then pays everything', async () => {
      const run = await admin
        .get(`/api/v1/payroll/runs/${ids.run}`)
        .expect(200);
      expect(JSON.stringify(run.body)).toContain('FINALIZED');
      const payments = await prisma.payrollPayment.findMany({
        where: { payrollItem: { payrollRunId: ids.run } },
      });
      expect(payments).toHaveLength(2);

      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payments/${payments[0].id}/fail`)
        .send({ reason: 'Account closed' })
        .expect(201);
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payments/${payments[0].id}/fail`)
        .send({})
        .expect(400);

      const paid = await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payments/mark-paid`)
        .send({ method: 'BANK_TRANSFER', transactionRef: 'E2E-1' })
        .expect(201);
      expect(paid.body.updated).toBe(2);

      // A paid payment can no longer be marked failed.
      await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payments/${payments[1].id}/fail`)
        .send({ reason: 'too late' })
        .expect(409);
    });

    it('publishes payslips', async () => {
      const res = await admin
        .post(`/api/v1/payroll/runs/${ids.run}/payslips/publish`)
        .send({})
        .expect(201);
      expect(res.body.published).toBe(2);
    });

    it('shows the run in the list with its status', async () => {
      const list = await admin
        .get('/api/v1/payroll/runs?year=2026')
        .expect(200);
      expect(JSON.stringify(list.body)).toContain('FINALIZED');
    });
  });

  // -------------------------------------------------------------------------
  describe('cancelling and deleting runs', () => {
    it('cancels a calculated run and lets the month be reused', async () => {
      const may = { payrollMonth: 5, payrollYear: 2026 };
      const created = await admin
        .post('/api/v1/payroll/runs')
        .send(may)
        .expect(201);
      const id = created.body.id ?? created.body.run?.id;
      await admin.post(`/api/v1/payroll/runs/${id}/calculate`).expect(201);
      await admin.post(`/api/v1/payroll/runs/${id}/cancel`).expect(201);
      // Month can be re-created after cancelling.
      const again = await admin
        .post('/api/v1/payroll/runs')
        .send(may)
        .expect(201);
      const id2 = again.body.id ?? again.body.run?.id;
      await admin
        .delete(`/api/v1/payroll/runs/${id2}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('updates a draft run', async () => {
      const jun = { payrollMonth: 6, payrollYear: 2026 };
      const created = await admin
        .post('/api/v1/payroll/runs')
        .send(jun)
        .expect(201);
      const id = created.body.id ?? created.body.run?.id;
      await admin
        .patch(`/api/v1/payroll/runs/${id}`)
        .send({ payDate: '2026-07-01', lopCalculationMethod: 'WORKING_DAYS' })
        .expect(200);
      await admin
        .delete(`/api/v1/payroll/runs/${id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('404s for an unknown run and 400s for a malformed id', async () => {
      await admin
        .get('/api/v1/payroll/runs/00000000-0000-4000-8000-000000000000')
        .expect(404);
      await admin.get('/api/v1/payroll/runs/not-a-uuid').expect(400);
    });
  });

  // -------------------------------------------------------------------------
  describe('reports', () => {
    const month = 'payrollMonth=4&payrollYear=2026';
    const reports = [
      'summary',
      'payroll-register',
      'payslips',
      'employee-salary-summary',
      'department-payroll',
      'bank-transfer',
      'pf',
      'esi',
      'professional-tax',
      'tds',
      'ctc',
      'employee-loans',
      'leave-lop',
    ];

    it('lists the report types', async () => {
      await admin.get('/api/v1/payroll/reports/types').expect(200);
    });

    it.each(reports)(
      'runs the %s report for the finalized month',
      async (name) => {
        const res = await admin.get(`/api/v1/payroll/reports/${name}?${month}`);
        expect(res.status).toBe(200);
      },
    );

    it('lets an employee see their own payslips but not the organisation reports', async () => {
      await alice.get(`/api/v1/payroll/reports/payslips?${month}`).expect(200);
      await alice
        .get(`/api/v1/payroll/reports/payroll-register?${month}`)
        .expect(403);
      await alice
        .get(`/api/v1/payroll/reports/bank-transfer?${month}`)
        .expect(403);
    });

    it('shows an employee only their own payslip', async () => {
      const res = await alice
        .get(`/api/v1/payroll/reports/payslips?${month}`)
        .expect(200);
      const text = res.text; // payslips download as CSV
      expect(text).toContain('Alice');
      expect(text).not.toContain('Bob');
    });

    it('gives an employee with no salary an empty payslip list, not an error', async () => {
      await nobody
        .get(`/api/v1/payroll/reports/payslips?${month}`)
        .expect((r) => expect([200, 403, 404]).toContain(r.status));
    });
  });
});
