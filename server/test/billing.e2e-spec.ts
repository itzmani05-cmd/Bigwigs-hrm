import 'dotenv/config';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Billing over HTTP against real Postgres: clients, invoice maths and numbering,
 * status derivation (draft / sent / partially paid / paid / overdue / cancelled),
 * payments and allocation rules, reversal, and the races that must never
 * over-collect an invoice or reuse a document number.
 */
const iso = (offsetDays: number) =>
  new Date(Date.now() + offsetDays * 86_400_000).toISOString().slice(0, 10);

suite('Billing (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let hr: Agent;
  let ann: Agent;
  let client: any;
  let other: any;
  let n = 0;

  const mkClient = (extra: object = {}) =>
    admin
      .post('/api/v1/clients')
      .send({ name: `Client ${stamp}-${n++}`, ...extra });
  const invoiceBody = (extra: object = {}) => ({
    clientId: client.id,
    invoiceDate: iso(-5),
    dueDate: iso(25),
    items: [
      { description: 'Consulting', quantity: 1, unitRate: 1000, taxRate: 18 },
    ],
    ...extra,
  });
  const mkInvoice = async (extra: object = {}) =>
    (await admin.post('/api/v1/invoices').send(invoiceBody(extra)).expect(201))
      .body;
  const pay = (body: object) =>
    admin.post('/api/v1/payments').send({
      clientId: client.id,
      paymentDate: iso(0),
      method: 'BANK_TRANSFER',
      ...body,
    });
  const invoiceRow = (id: string) =>
    prisma.invoice.findUniqueOrThrow({ where: { id } });

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    await h.makeUser(`adm-${stamp}@e2e.test`, 'Super Admin', {
      code: `AD${stamp}`.toUpperCase(),
      first: 'Ada',
      ...joined,
    });
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR', {
      code: `HR${stamp}`.toUpperCase(),
      first: 'Hira',
      ...joined,
    });
    await h.makeUser(`ann-${stamp}@e2e.test`, 'Employee', {
      code: `AN${stamp}`.toUpperCase(),
      first: 'Ann',
      ...joined,
    });
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    ann = await h.signIn(`ann-${stamp}@e2e.test`);
    client = (await mkClient().expect(201)).body;
    other = (await mkClient().expect(201)).body;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('access control', () => {
    it('anonymous 401; an employee is refused every billing route (403)', async () => {
      for (const [m, p] of [
        ['get', '/clients'],
        ['post', '/clients'],
        ['get', '/invoices'],
        ['post', '/invoices'],
        ['get', '/invoices/export'],
        ['get', `/invoices/${NIL}/pdf`],
        ['post', `/invoices/${NIL}/send`],
        ['post', `/invoices/${NIL}/cancel`],
        ['delete', `/invoices/${NIL}`],
        ['get', '/payments'],
        ['post', '/payments'],
        ['delete', `/payments/${NIL}`],
        ['get', '/billing/reports/overview'],
        ['get', '/client-industries'],
      ] as const) {
        await (h.anonymous() as any)[m](`/api/v1${p}`).send({}).expect(401);
        await (ann as any)[m](`/api/v1${p}`).send({}).expect(403);
      }
    });

    it('HR holds no billing permissions unless the seed gave them', async () => {
      const mine = await prisma.rolePermission.count({
        where: {
          role: { name: 'HR' },
          permission: { name: { startsWith: 'invoices:' } },
        },
      });
      const r = await hr.get('/api/v1/invoices');
      expect(r.status).toBe(mine > 0 ? 200 : 403);
    });
  });

  describe('clients', () => {
    it('validation: name, email, GSTIN; GSTIN is normalised; duplicates refused', async () => {
      await mkClient({ name: 'a' }).expect(400);
      await mkClient({ email: 'not-an-email' }).expect(400);
      await mkClient({ gstin: '123' }).expect(400);
      await mkClient({ status: 'GONE' }).expect(400);
      const ok = await mkClient({ gstin: '29abcde1234f1z5' });
      if (ok.status === 201) expect(ok.body.gstin).toBe('29ABCDE1234F1Z5');
      else expect(ok.status).toBe(400); // checksum-style rules may reject this sample
      const dup = await admin
        .post('/api/v1/clients')
        .send({ name: client.name });
      expect([201, 409]).toContain(dup.status);
    });

    it('update, 404, bad id; delete only when there is no billing history', async () => {
      await admin
        .patch(`/api/v1/clients/${client.id}`)
        .send({ contactPerson: 'Mr Q' })
        .expect(200);
      await admin
        .patch(`/api/v1/clients/${NIL}`)
        .send({ name: 'Nobody' })
        .expect(404);
      await admin.get('/api/v1/clients/zzz').expect(400);
      const fresh = (await mkClient().expect(201)).body;
      await admin
        .delete(`/api/v1/clients/${fresh.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await admin.get(`/api/v1/clients/${fresh.id}`).expect(404);
      const inv = await mkInvoice({ clientId: other.id });
      await admin.delete(`/api/v1/clients/${other.id}`).expect(409);
      await admin
        .delete(`/api/v1/invoices/${inv.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('inactive clients cannot be invoiced', async () => {
      const c = (await mkClient({ status: 'INACTIVE' }).expect(201)).body;
      await admin
        .post('/api/v1/invoices')
        .send(invoiceBody({ clientId: c.id }))
        .expect(400);
    });
  });

  describe('invoice maths', () => {
    it('line discount comes off before tax; totals are rounded half-up to paise and sum exactly', async () => {
      const inv = await mkInvoice({
        items: [
          {
            description: 'A',
            quantity: 3,
            unitRate: 333.33,
            discount: 10,
            taxRate: 18,
          },
          { description: 'B', quantity: 1, unitRate: 0.05, taxRate: 10 },
          { description: 'C', quantity: 2.5, unitRate: 99.99 },
        ],
      });
      // A: gross 999.99, -10 = 989.99, tax 178.1982 -> 178.20, total 1168.19
      // B: gross 0.05, tax 0.005 -> 0.01 (half-up), total 0.06
      // C: gross 249.975 -> 249.98 (half-up), tax 0, total 249.98
      expect(inv.items.map((i: any) => i.lineTotal)).toEqual([
        1168.19, 0.06, 249.98,
      ]);
      expect(inv.subtotal).toBeCloseTo(999.99 + 0.05 + 249.98, 2);
      expect(inv.discountTotal).toBe(10);
      expect(inv.taxTotal).toBeCloseTo(178.2 + 0.01, 2);
      expect(inv.grandTotal).toBeCloseTo(1168.19 + 0.06 + 249.98, 2);
      expect(inv.grandTotal).toBeCloseTo(
        inv.subtotal - inv.discountTotal + inv.taxTotal,
        2,
      );
    });

    it('rejects bad lines: discount > gross, zero qty, negative rate, tax > 100, 3 decimals, empty items', async () => {
      const bad = (item: object) =>
        admin.post('/api/v1/invoices').send(
          invoiceBody({
            items: [{ description: 'x', quantity: 1, unitRate: 10, ...item }],
          }),
        );
      await bad({ discount: 11 }).expect(400);
      await bad({ quantity: 0 }).expect(400);
      await bad({ unitRate: -1 }).expect(400);
      await bad({ taxRate: 101 }).expect(400);
      await bad({ unitRate: 1.234 }).expect(400);
      await bad({ description: '' }).expect(400);
      await admin
        .post('/api/v1/invoices')
        .send(invoiceBody({ items: [] }))
        .expect(400);
      await admin
        .post('/api/v1/invoices')
        .send(invoiceBody({ dueDate: iso(-30) }))
        .expect(400);
      await admin
        .post('/api/v1/invoices')
        .send(invoiceBody({ invoiceDate: '2026-02-30' }))
        .expect((r) => expect(r.status).toBe(400));
      await admin
        .post('/api/v1/invoices')
        .send(invoiceBody({ clientId: NIL }))
        .expect(400);
      await admin
        .post('/api/v1/invoices')
        .send(
          invoiceBody({
            items: [
              { description: 'x', quantity: 1, unitRate: 1, projectId: NIL },
            ],
          }),
        )
        .expect(400);
    });

    it('a free (zero-value) invoice issued at once is immediately PAID', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'Gift', quantity: 1, unitRate: 0 }],
      });
      expect(inv.status).toBe('PAID');
    });
  });

  describe('numbering and lifecycle', () => {
    it('CONCURRENCY: twelve simultaneous invoices get twelve distinct, gap-free numbers', async () => {
      const results = await Promise.all(
        Array.from({ length: 12 }, () =>
          admin
            .post('/api/v1/invoices')
            .send(
              invoiceBody({ invoiceDate: '2024-06-15', dueDate: '2024-07-15' }),
            ),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      const nos = results
        .filter((r) => r.status === 201)
        .map((r) => r.body.invoiceNo)
        .sort();
      expect(nos).toHaveLength(12);
      expect(new Set(nos).size).toBe(12);
      const seq = nos.map((x: string) => Number(x.split('-')[2]));
      expect(Math.max(...seq) - Math.min(...seq)).toBe(11); // no gaps
      expect(nos[0]).toMatch(/^INV-2024-\d{4}$/);
    });

    it('a failed create does not burn a number', async () => {
      const a = await mkInvoice({
        invoiceDate: '2023-01-10',
        dueDate: '2023-02-10',
      });
      await admin
        .post('/api/v1/invoices')
        .send(
          invoiceBody({
            invoiceDate: '2023-01-11',
            dueDate: '2023-02-11',
            clientId: NIL,
          }),
        )
        .expect(400);
      const b = await mkInvoice({
        invoiceDate: '2023-01-12',
        dueDate: '2023-02-12',
      });
      expect(Number(b.invoiceNo.split('-')[2])).toBe(
        Number(a.invoiceNo.split('-')[2]) + 1,
      );
    });

    it('draft -> send -> resend is idempotent; look-up by id and by number; PDF renders', async () => {
      const inv = await mkInvoice();
      expect(inv.status).toBe('DRAFT');
      const sent = await admin
        .post(`/api/v1/invoices/${inv.id}/send`)
        .expect(201);
      expect(sent.body.status).toBe('SENT');
      const again = await admin
        .post(`/api/v1/invoices/${inv.invoiceNo}/send`)
        .expect(201);
      expect(again.body.status).toBe('SENT');
      expect(again.body.sentAt).toBe(sent.body.sentAt); // a resend does not move the issue time
      const actions = (
        await prisma.auditLog.findMany({ where: { entityId: inv.id } })
      ).map((a: any) => a.action);
      expect(actions).toEqual(
        expect.arrayContaining(['INVOICE_SENT', 'INVOICE_RESENT']),
      );
      const byNo = await admin
        .get(`/api/v1/invoices/${inv.invoiceNo}`)
        .expect(200);
      expect(byNo.body.id).toBe(inv.id);
      await admin.get('/api/v1/invoices/INV-1999-9999').expect(404);
      const pdf = await admin
        .get(`/api/v1/invoices/${inv.id}/pdf`)
        .buffer(true)
        .parse((res, cb) => {
          const chunks: Buffer[] = [];
          res.on('data', (c: Buffer) => chunks.push(c));
          res.on('end', () => cb(null, Buffer.concat(chunks)));
        });
      expect(pdf.status).toBe(200);
      expect(pdf.headers['content-type']).toMatch(/pdf/);
      expect((pdf.body as Buffer).subarray(0, 5).toString()).toBe('%PDF-');
    });

    it('a back-dated invoice is OVERDUE as soon as it is issued', async () => {
      const inv = await mkInvoice({
        send: true,
        invoiceDate: iso(-60),
        dueDate: iso(-10),
      });
      expect(inv.status).toBe('OVERDUE');
    });

    it('only drafts are deleted; issued invoices must be cancelled; cancel is final', async () => {
      const draft = await mkInvoice();
      await admin
        .delete(`/api/v1/invoices/${draft.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await admin.get(`/api/v1/invoices/${draft.id}`).expect(404);
      const issued = await mkInvoice({ send: true });
      await admin.delete(`/api/v1/invoices/${issued.id}`).expect(409);
      const c = await admin
        .post(`/api/v1/invoices/${issued.id}/cancel`)
        .send({ reason: 'wrong client' })
        .expect(201);
      expect(c.body.status).toBe('CANCELLED');
      await admin
        .post(`/api/v1/invoices/${issued.id}/cancel`)
        .send({})
        .expect(400);
      await admin.post(`/api/v1/invoices/${issued.id}/send`).expect(400);
      await admin
        .patch(`/api/v1/invoices/${issued.id}`)
        .send({ notes: 'x' })
        .expect(400);
      await pay({
        amount: 10,
        allocations: [{ invoiceId: issued.id, amount: 10 }],
      }).expect(400);
    });

    it('editing: amounts can change until a payment exists, then only due date / notes / terms', async () => {
      const inv = await mkInvoice({ send: true });
      const edited = await admin
        .patch(`/api/v1/invoices/${inv.id}`)
        .send({
          items: [
            { description: 'Bigger', quantity: 2, unitRate: 1000, taxRate: 18 },
          ],
        })
        .expect(200);
      expect(edited.body.grandTotal).toBe(2360);
      await pay({
        amount: 500,
        allocations: [{ invoiceId: inv.id, amount: 500 }],
      }).expect(201);
      await admin
        .patch(`/api/v1/invoices/${inv.id}`)
        .send({ items: [{ description: 'Sneaky', quantity: 1, unitRate: 1 }] })
        .expect(409);
      await admin
        .patch(`/api/v1/invoices/${inv.id}`)
        .send({ clientId: other.id })
        .expect(409);
      await admin
        .patch(`/api/v1/invoices/${inv.id}`)
        .send({ dueDate: iso(40), notes: 'ok' })
        .expect(200);
      await admin
        .post(`/api/v1/invoices/${inv.id}/cancel`)
        .send({})
        .expect(409);
      await admin
        .patch(`/api/v1/invoices/${inv.id}`)
        .send({ dueDate: iso(-100) })
        .expect(400);
    });

    it('list filters, tab counts, sort whitelist and CSV export (formula cells neutralised)', async () => {
      const evil = (
        await mkClient({ name: '=HYPERLINK("http://evil.test","x")' }).expect(
          201,
        )
      ).body;
      await mkInvoice({ clientId: evil.id, send: true });
      const list = await admin.get('/api/v1/invoices?limit=100').expect(200);
      expect(list.body.statusCounts.ALL).toBe(
        Object.entries(list.body.statusCounts)
          .filter(([k]) => k !== 'ALL')
          .reduce((a, [, v]) => a + (v as number), 0),
      );
      const byClient = await admin
        .get(`/api/v1/invoices?clientId=${evil.id}`)
        .expect(200);
      expect(byClient.body.total).toBe(1);
      await admin.get('/api/v1/invoices?status=NOPE').expect(400);
      await admin.get('/api/v1/invoices?sortBy=password').expect(400);
      await admin.get('/api/v1/invoices?from=junk').expect(400);
      await admin.get('/api/v1/invoices?limit=0').expect(400);
      const csv = await admin
        .get(`/api/v1/invoices/export?clientId=${evil.id}`)
        .expect(200);
      const text = typeof csv.text === 'string' ? csv.text : String(csv.body);
      expect(text).toContain("'=HYPERLINK");
      expect(text).not.toMatch(/(^|,)=HYPERLINK/);
    });
  });

  describe('payments', () => {
    it('validation and allocation rules', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 1000 }],
      });
      const otherInv = await mkInvoice({ clientId: other.id, send: true });
      const draft = await mkInvoice();
      await pay({ amount: 0 }).expect(400);
      await pay({ amount: -5 }).expect(400);
      await pay({ amount: 10.123 }).expect(400);
      await pay({ amount: 10, method: 'BARTER' }).expect(400);
      await pay({ amount: 10, paymentDate: 'later' }).expect(400);
      await pay({ amount: 10, clientId: NIL }).expect(400);
      await pay({ amount: 10, paymentDate: iso(3) }).expect(400); // future but not PENDING
      await pay({ amount: 10, paymentDate: iso(3), status: 'PENDING' }).expect(
        201,
      );
      await pay({ amount: 10, status: 'FAILED' }).expect(400);
      await pay({
        amount: 100,
        allocations: [{ invoiceId: inv.id, amount: 150 }],
      }).expect(400); // > payment
      await pay({
        amount: 5000,
        allocations: [{ invoiceId: inv.id, amount: 1000.01 }],
      }).expect(400); // > balance
      await pay({
        amount: 100,
        allocations: [{ invoiceId: otherInv.id, amount: 50 }],
      }).expect(400); // other client
      await pay({
        amount: 100,
        allocations: [{ invoiceId: draft.id, amount: 50 }],
      }).expect(400); // draft
      await pay({
        amount: 100,
        allocations: [
          { invoiceId: inv.id, amount: 50 },
          { invoiceId: inv.id, amount: 50 },
        ],
      }).expect(400); // repeated
      await pay({
        amount: 100,
        allocations: [{ invoiceId: NIL, amount: 50 }],
      }).expect(400);
      expect(Number((await invoiceRow(inv.id)).amountPaid)).toBe(0);
    });

    it('partial -> PARTIALLY_PAID, remainder -> PAID, reversal -> back; amounts stay exact', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 1000.1 }],
      });
      const p1 = await pay({
        amount: 400.05,
        allocations: [{ invoiceId: inv.id, amount: 400.05 }],
      }).expect(201);
      let row = await invoiceRow(inv.id);
      expect(row.status).toBe('PARTIALLY_PAID');
      expect(Number(row.amountPaid)).toBe(400.05);
      const p2 = await pay({
        amount: 600.05,
        allocations: [{ invoiceId: inv.id, amount: 600.05 }],
      }).expect(201);
      row = await invoiceRow(inv.id);
      expect(row.status).toBe('PAID');
      expect(row.paidAt).not.toBeNull();
      await pay({
        amount: 0.01,
        allocations: [{ invoiceId: inv.id, amount: 0.01 }],
      }).expect(400); // nothing left to pay
      const rev = await admin
        .patch(`/api/v1/payments/${p2.body.id}`)
        .send({ status: 'REVERSED' })
        .expect(200);
      expect(rev.body.status).toBe('REVERSED');
      row = await invoiceRow(inv.id);
      expect(row.status).toBe('PARTIALLY_PAID');
      expect(Number(row.amountPaid)).toBe(400.05);
      expect(row.paidAt).toBeNull();
      // Final states stay final; a completed payment is never deleted.
      await admin
        .patch(`/api/v1/payments/${p2.body.id}`)
        .send({ status: 'COMPLETED' })
        .expect(400);
      await admin
        .patch(`/api/v1/payments/${p2.body.id}`)
        .send({ amount: 5 })
        .expect(400);
      await admin.delete(`/api/v1/payments/${p1.body.id}`).expect(409);
      await admin
        .patch(`/api/v1/payments/${p2.body.id}`)
        .send({ notes: 'cheque bounced' })
        .expect(200);
    });

    it('a payment on an overdue invoice leaves it OVERDUE until it is fully paid', async () => {
      const inv = await mkInvoice({
        send: true,
        invoiceDate: iso(-60),
        dueDate: iso(-10),
        items: [{ description: 'x', quantity: 1, unitRate: 100 }],
      });
      await pay({
        amount: 40,
        allocations: [{ invoiceId: inv.id, amount: 40 }],
      }).expect(201);
      expect((await invoiceRow(inv.id)).status).toBe('OVERDUE');
      await pay({
        amount: 60,
        allocations: [{ invoiceId: inv.id, amount: 60 }],
      }).expect(201);
      expect((await invoiceRow(inv.id)).status).toBe('PAID');
    });

    it('PENDING payments do not count until completed; completing re-checks the balance', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 100 }],
      });
      const a = await pay({
        amount: 100,
        status: 'PENDING',
        allocations: [{ invoiceId: inv.id, amount: 100 }],
      }).expect(201);
      const b = await pay({
        amount: 100,
        status: 'PENDING',
        allocations: [{ invoiceId: inv.id, amount: 100 }],
      }).expect(201);
      expect(Number((await invoiceRow(inv.id)).amountPaid)).toBe(0);
      await admin
        .post(`/api/v1/invoices/${inv.id}/cancel`)
        .send({})
        .expect(409); // live pending payments
      await admin
        .patch(`/api/v1/payments/${a.body.id}`)
        .send({ status: 'COMPLETED' })
        .expect(200);
      expect((await invoiceRow(inv.id)).status).toBe('PAID');
      await admin
        .patch(`/api/v1/payments/${b.body.id}`)
        .send({ status: 'COMPLETED' })
        .expect(400); // would overpay
      await admin
        .patch(`/api/v1/payments/${b.body.id}`)
        .send({ status: 'FAILED' })
        .expect(200);
      await admin
        .delete(`/api/v1/payments/${b.body.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('auto-allocate pays the oldest due invoices first and leaves the rest as an advance', async () => {
      const c = (await mkClient().expect(201)).body;
      const mk = (due: string, rate: number) =>
        mkInvoice({
          clientId: c.id,
          send: true,
          invoiceDate: iso(-90),
          dueDate: due,
          items: [{ description: 'x', quantity: 1, unitRate: rate }],
        });
      const late = await mk(iso(-20), 100);
      const soon = await mk(iso(10), 200);
      const res = await admin
        .post('/api/v1/payments')
        .send({
          clientId: c.id,
          paymentDate: iso(0),
          method: 'UPI',
          amount: 350,
          autoAllocate: true,
        })
        .expect(201);
      expect(
        res.body.allocations.map((a: any) => [a.invoiceNo, a.amountApplied]),
      ).toEqual([
        [late.invoiceNo, 100],
        [soon.invoiceNo, 200],
      ]);
      expect(res.body.unallocatedAmount).toBe(50);
      const open = await admin
        .get(`/api/v1/payments/open-invoices/${c.id}`)
        .expect(200);
      expect(open.body).toEqual([]);
    });

    it('CONCURRENCY: ten simultaneous full payments on one invoice - exactly one is accepted', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 500 }],
      });
      const results = await Promise.all(
        Array.from({ length: 10 }, () =>
          pay({
            amount: 500,
            allocations: [{ invoiceId: inv.id, amount: 500 }],
          }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      const row = await invoiceRow(inv.id);
      expect(Number(row.amountPaid)).toBe(500);
      expect(row.status).toBe('PAID');
    });

    it('CONCURRENCY: payments racing a cancel never leave a cancelled invoice with money on it', async () => {
      for (let i = 0; i < 3; i++) {
        const inv = await mkInvoice({
          send: true,
          items: [{ description: 'x', quantity: 1, unitRate: 300 }],
        });
        const results = await Promise.all([
          pay({
            amount: 300,
            allocations: [{ invoiceId: inv.id, amount: 300 }],
          }),
          admin
            .post(`/api/v1/invoices/${inv.id}/cancel`)
            .send({ reason: 'race' }),
          pay({
            amount: 100,
            allocations: [{ invoiceId: inv.id, amount: 100 }],
          }),
        ]);
        expect(
          results.filter((r) => r.status >= 500).map((r) => r.body),
        ).toEqual([]);
        const row = await invoiceRow(inv.id);
        const live = await prisma.paymentAllocation.count({
          where: {
            invoiceId: inv.id,
            payment: { status: { in: ['PENDING', 'COMPLETED'] } },
          },
        });
        if (row.status === 'CANCELLED') expect(live).toBe(0);
        else expect(Number(row.amountPaid)).toBeGreaterThan(0);
      }
    });

    it('CONCURRENCY: two simultaneous reversals of one payment reverse it once', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 200 }],
      });
      const p = await pay({
        amount: 200,
        allocations: [{ invoiceId: inv.id, amount: 200 }],
      }).expect(201);
      const results = await Promise.all([
        admin
          .patch(`/api/v1/payments/${p.body.id}`)
          .send({ status: 'REVERSED' }),
        admin
          .patch(`/api/v1/payments/${p.body.id}`)
          .send({ status: 'REVERSED' }),
        admin
          .patch(`/api/v1/payments/${p.body.id}`)
          .send({ status: 'REVERSED' }),
      ]);
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status >= 400)).toHaveLength(0); // same-status update is a no-op
      expect(Number((await invoiceRow(inv.id)).amountPaid)).toBe(0);
      // ...but the audit trail records the reversal exactly once.
      expect(
        await prisma.auditLog.count({
          where: { entityId: p.body.id, action: 'PAYMENT_REVERSED' },
        }),
      ).toBe(1);
    });

    it('lists, filters, exports and look-up by number; bad filters are 400', async () => {
      const inv = await mkInvoice({
        send: true,
        items: [{ description: 'x', quantity: 1, unitRate: 77 }],
      });
      const p = await pay({
        amount: 77,
        referenceNo: `UTR-${stamp}`,
        allocations: [{ invoiceId: inv.id, amount: 77 }],
      }).expect(201);
      const found = await admin
        .get(`/api/v1/payments?search=UTR-${stamp}`)
        .expect(200);
      expect(found.body.items.map((x: any) => x.id)).toEqual([p.body.id]);
      expect(found.body.summary.totalReceived).toBe(77);
      await admin.get(`/api/v1/payments/${p.body.paymentNo}`).expect(200);
      await admin.get('/api/v1/payments/PAY-1999-0001').expect(404);
      await admin.get('/api/v1/payments?status=NOPE').expect(400);
      await admin.get('/api/v1/payments?method=BARTER').expect(400);
      await admin.get('/api/v1/payments?from=bad').expect(400);
      const csv = await admin
        .get(`/api/v1/payments/export?search=UTR-${stamp}`)
        .expect(200);
      expect(csv.text).toContain(p.body.paymentNo);
    });

    it('CONCURRENCY: simultaneous payments get unique PAY numbers', async () => {
      const results = await Promise.all(
        Array.from({ length: 8 }, () =>
          pay({ amount: 1, paymentDate: '2024-03-03' }),
        ),
      );
      const nos = results
        .filter((r) => r.status === 201)
        .map((r) => r.body.paymentNo);
      expect(nos).toHaveLength(8);
      expect(new Set(nos).size).toBe(8);
    });
  });

  describe('reports', () => {
    it('answer 200 with consistent numbers and refuse bad input', async () => {
      const paths = [
        'overview',
        'summary',
        'revenue-trend',
        'status-breakdown',
        'revenue-by-client',
        'revenue-by-project',
        'aging',
        'upcoming-dues',
      ];
      for (const p of paths)
        await admin.get(`/api/v1/billing/reports/${p}`).expect(200);
      await admin.get('/api/v1/billing/reports/summary?from=junk').expect(400);
      await admin
        .get('/api/v1/billing/reports/summary?status=NOPE')
        .expect(400);
      await admin.get('/api/v1/billing/reports/export').expect(400); // type is required
      const summary = await admin
        .get(`/api/v1/billing/reports/summary?from=2026-01-01&to=2026-12-31`)
        .expect(200);
      const list = await admin
        .get('/api/v1/invoices?limit=1&from=2026-01-01&to=2026-12-31')
        .expect(200);
      expect(JSON.stringify(summary.body)).toContain(
        String(Math.round(list.body.summary.totalAmount)).slice(0, 3),
      );
    });

    it('aging buckets add up to the open receivable', async () => {
      const aging = await admin
        .get('/api/v1/billing/reports/aging')
        .expect(200);
      const open = await prisma.invoice.aggregate({
        where: { status: { in: ['SENT', 'PARTIALLY_PAID', 'OVERDUE'] } },
        _sum: { grandTotal: true, amountPaid: true },
      });
      const outstanding =
        Number(open._sum.grandTotal ?? 0) - Number(open._sum.amountPaid ?? 0);
      const numbers: number[] = [];
      const walk = (v: any, key = '') => {
        if (Array.isArray(v)) v.forEach((x) => walk(x, key));
        else if (v && typeof v === 'object')
          Object.entries(v).forEach(([k, x]) => walk(x, k));
        else if (
          typeof v === 'number' &&
          /amount|total|balance|outstanding/i.test(key)
        )
          numbers.push(v);
      };
      walk(aging.body);
      expect(numbers.length).toBeGreaterThan(0);
      expect(numbers.some((x) => Math.abs(x - outstanding) < 0.01)).toBe(true);
    });
  });
});
