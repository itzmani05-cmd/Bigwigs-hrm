/**
 * Two-shift sample data: a Morning and a Night (overnight) shift, 30 people (18 on Morning,
 * 12 on Night; one Team Leader per shift, each person with a login), one team per
 * shift, leave balances and leave requests (approved, rejected, cancelled and pending, with
 * approvals), and the past three months of attendance with work sessions, breaks,
 * sign-in sessions and page visits that follow each shift's real hours.
 *
 * Night shift convention (matches the app): the attendance record belongs to the day
 * the shift STARTED. A check-in at 22:00 on Monday and a check-out at 06:00 on Tuesday
 * are one record dated Monday.
 *
 * ADD ONLY and safe to run twice: existing shifts, people and attendance days are kept.
 * Emails end in @bigwigs-demo.test, employee codes start with SHF, password Demo@12345.
 *
 *   npx tsx prisma/scripts/seed-two-shift-data.ts --yes
 *   npx tsx prisma/scripts/seed-two-shift-data.ts --yes --reset-shf   (first clears this script's own
 *       attendance / leave / sign-ins for the SHF people, then rebuilds them)
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { Prisma, PrismaClient } from '../../generated/prisma/client';

const DEMO_DOMAIN = 'bigwigs-demo.test';
const DEMO_PASSWORD = 'Demo@12345';
const TIMEZONE = 'Asia/Kolkata';
/** How far back the attendance goes. */
const MONTHS_BACK = 3;

// --- helpers -----------------------------------------------------------------

const hash = (text: string) => {
  let h = 2166136261;
  for (const c of text) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const rng = (seed: string) => {
  let a = hash(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const chunk = <T>(rows: T[], size = 300): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < rows.length; i += size) out.push(rows.slice(i, i + size));
  return out;
};
const ymd = (d: Date) => d.toISOString().slice(0, 10);
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(
  new Date(),
);
const addDays = (key: string, n: number) => {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return ymd(d);
};
const isWeekday = (key: string) => {
  const d = new Date(`${key}T00:00:00Z`).getUTCDay();
  return d >= 1 && d <= 5;
};
const dateOnly = (key: string) => new Date(`${key}T00:00:00Z`);
/** `minutes` after midnight (Asia/Kolkata) of `key`; minutes past 1440 land on the next day. */
const at = (key: string, minutes: number) =>
  new Date(new Date(`${key}T00:00:00+05:30`).getTime() + minutes * 60_000);
const timeOnly = (hhmm: string) => new Date(`1970-01-01T${hhmm}:00Z`);

// --- the shifts and the people -----------------------------------------------

type ShiftCode = 'MRN' | 'NGT';

const SHIFTS: Array<{
  code: ShiftCode;
  name: string;
  start: string;
  end: string;
  startMin: number;
  /** Shift length in minutes (the night shift crosses midnight, so end < start on the clock). */
  length: number;
  overnight: boolean;
  grace: number;
  breakMinutes: number;
}> = [
  {
    code: 'MRN',
    name: 'Morning Shift',
    start: '06:00',
    end: '14:00',
    startMin: 360,
    length: 480,
    overnight: false,
    grace: 10,
    breakMinutes: 30,
  },
  {
    code: 'NGT',
    name: 'Night Shift',
    start: '22:00',
    end: '06:00',
    startMin: 1320,
    length: 480,
    overnight: true,
    grace: 10,
    breakMinutes: 30,
  },
];

interface Person {
  code: string;
  first: string;
  last: string;
  shift: ShiftCode;
  leader: boolean;
  city: string;
  state: string;
  gender: string;
  dob: string;
  joined: string;
  lateProne?: boolean;
}

const person = (
  code: string,
  first: string,
  last: string,
  shift: ShiftCode,
  leader: boolean,
  city: string,
  state: string,
  gender: string,
  dob: string,
  joined: string,
  lateProne = false,
): Person => ({
  code,
  first,
  last,
  shift,
  leader,
  city,
  state,
  gender,
  dob,
  joined,
  lateProne,
});

const PEOPLE: Person[] = [
  person(
    'SHF101',
    'Harsh',
    'Vardhan',
    'MRN',
    true,
    'Bengaluru',
    'Karnataka',
    'Male',
    '1989-02-11',
    '2022-06-06',
  ),
  person(
    'SHF102',
    'Pallavi',
    'Nair',
    'MRN',
    false,
    'Bengaluru',
    'Karnataka',
    'Female',
    '1996-08-19',
    '2023-03-13',
  ),
  person(
    'SHF103',
    'Gopal',
    'Krishna',
    'MRN',
    false,
    'Bengaluru',
    'Karnataka',
    'Male',
    '1994-11-02',
    '2023-09-04',
    true,
  ),
  person(
    'SHF104',
    'Tara',
    'Singh',
    'MRN',
    false,
    'Bengaluru',
    'Karnataka',
    'Female',
    '1998-04-27',
    '2024-05-20',
  ),
  person(
    'SHF301',
    'Jaideep',
    'Mehta',
    'NGT',
    true,
    'Chennai',
    'Tamil Nadu',
    'Male',
    '1987-05-23',
    '2021-11-08',
  ),
  person(
    'SHF302',
    'Fatima',
    'Zaidi',
    'NGT',
    false,
    'Chennai',
    'Tamil Nadu',
    'Female',
    '1995-03-12',
    '2023-02-06',
  ),
  person(
    'SHF303',
    'Naveen',
    'Kumar',
    'NGT',
    false,
    'Chennai',
    'Tamil Nadu',
    'Male',
    '1996-10-04',
    '2023-10-16',
    true,
  ),
  person(
    'SHF304',
    'Roshni',
    'Bhat',
    'NGT',
    false,
    'Chennai',
    'Tamil Nadu',
    'Female',
    '1999-07-21',
    '2024-06-03',
  ),
];

// Fill the crews up to 18 Morning and 12 Night people with generated (but fixed) names.
const FIRST: Array<[string, string]> = [
  ['Aarav', 'Male'],
  ['Diya', 'Female'],
  ['Vihaan', 'Male'],
  ['Ananya', 'Female'],
  ['Arjun', 'Male'],
  ['Meera', 'Female'],
  ['Rohan', 'Male'],
  ['Isha', 'Female'],
  ['Karthik', 'Male'],
  ['Sneha', 'Female'],
  ['Rahul', 'Male'],
  ['Divya', 'Female'],
  ['Suresh', 'Male'],
  ['Lakshmi', 'Female'],
  ['Manoj', 'Male'],
  ['Priya', 'Female'],
  ['Deepak', 'Male'],
  ['Kavya', 'Female'],
  ['Sanjay', 'Male'],
  ['Nisha', 'Female'],
  ['Vikram', 'Male'],
  ['Pooja', 'Female'],
  ['Ashwin', 'Male'],
  ['Swathi', 'Female'],
];
const LAST = [
  'Iyer',
  'Reddy',
  'Patel',
  'Sharma',
  'Pillai',
  'Gowda',
  'Naidu',
  'Joshi',
  'Menon',
  'Shetty',
  'Verma',
  'Kulkarni',
  'Chopra',
  'Bose',
  'Rao',
  'Nambiar',
  'Thomas',
  'Das',
  'Banerjee',
  'Hegde',
  'Mishra',
  'Varma',
  'Khan',
  'Fernandes',
];
const CREW: Record<
  ShiftCode,
  {
    first: number;
    last: number;
    city: string;
    state: string;
    leaderCode: string;
  }
> = {
  MRN: {
    first: 105,
    last: 118,
    city: 'Bengaluru',
    state: 'Karnataka',
    leaderCode: 'SHF101',
  },
  NGT: {
    first: 305,
    last: 312,
    city: 'Chennai',
    state: 'Tamil Nadu',
    leaderCode: 'SHF301',
  },
};
{
  const taken = new Set(
    PEOPLE.map((p) => `${p.first} ${p.last}`.toLowerCase()),
  );
  for (const shift of ['MRN', 'NGT'] as ShiftCode[]) {
    const crew = CREW[shift];
    for (let num = crew.first; num <= crew.last; num += 1) {
      const r = rng(`crew:${num}`);
      let first: [string, string];
      let last: string;
      do {
        first = FIRST[Math.floor(r() * FIRST.length)];
        last = LAST[Math.floor(r() * LAST.length)];
      } while (taken.has(`${first[0]} ${last}`.toLowerCase()));
      taken.add(`${first[0]} ${last}`.toLowerCase());
      const year = 1985 + Math.floor(r() * 17);
      const dob = `${year}-${String(1 + Math.floor(r() * 12)).padStart(2, '0')}-${String(1 + Math.floor(r() * 27)).padStart(2, '0')}`;
      const joined = `${2021 + Math.floor(r() * 4)}-${String(1 + Math.floor(r() * 12)).padStart(2, '0')}-${String(1 + Math.floor(r() * 27)).padStart(2, '0')}`;
      PEOPLE.push(
        person(
          `SHF${num}`,
          first[0],
          last,
          shift,
          false,
          crew.city,
          crew.state,
          first[1],
          dob,
          joined,
          r() < 0.18,
        ),
      );
    }
  }
}

const emailOf = (p: Person) =>
  `${p.first}.${p.last}@${DEMO_DOMAIN}`.toLowerCase();
const ALLOCATION: Record<string, number> = { CL: 12, SL: 8, EL: 15 };

// --- main --------------------------------------------------------------------

/** Clears only what this script made for the SHF people (attendance, leave, sign-ins); people and teams stay. */
async function resetShf(prisma: PrismaClient) {
  const people = await prisma.employee.findMany({
    where: { employeeCode: { startsWith: 'SHF' } },
    select: { id: true, userId: true },
  });
  const ids = people.map((e) => e.id);
  const userIds = people
    .map((e) => e.userId)
    .filter((u): u is string => Boolean(u));
  await prisma.$transaction(
    async (tx) => {
      await tx.break.deleteMany({ where: { employeeId: { in: ids } } });
      await tx.workSession.deleteMany({ where: { employeeId: { in: ids } } });
      await tx.attendance.deleteMany({ where: { employeeId: { in: ids } } });
      await tx.pageVisit.deleteMany({ where: { userId: { in: userIds } } });
      await tx.userSession.deleteMany({ where: { userId: { in: userIds } } });
      await tx.leaveApproval.deleteMany({
        where: { leaveRequest: { employeeId: { in: ids } } },
      });
      await tx.leaveRequest.deleteMany({ where: { employeeId: { in: ids } } });
      await tx.leaveBalance.updateMany({
        where: { employeeId: { in: ids } },
        data: { usedDays: 0, pendingDays: 0 },
      });
    },
    { timeout: 120_000, maxWait: 20_000 },
  );
  await prisma.$executeRawUnsafe(
    'UPDATE leave_balances SET remaining_days = allocated_days + carried_forward_days WHERE employee_id = ANY($1::uuid[])',
    ids,
  );
  console.log(
    `Reset: cleared attendance, leave and sign-ins for ${ids.length} SHF people.`,
  );
}

async function main() {
  if (!process.argv.includes('--yes')) {
    const host = (process.env.DATABASE_URL ?? '')
      .replace(/^.*@/, '')
      .replace(/\/.*$/, '');
    console.log(
      `This adds 2 shifts, 30 people, leave and 3 months of attendance to: ${host || '(DATABASE_URL not set)'}`,
    );
    console.log(
      'It only adds rows and skips anything already there. Re-run with --yes to continue.',
    );
    process.exit(1);
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to add demo data with NODE_ENV=production.');
  }
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    if (process.argv.includes('--reset-shf')) await resetShf(prisma);
    await seed(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

async function seed(prisma: PrismaClient) {
  const now = new Date();
  const tally: Record<string, number> = {};
  const added = (table: string, n: number) => {
    if (n > 0) tally[table] = (tally[table] ?? 0) + n;
  };
  console.log(`Today (${TIMEZONE}): ${TODAY}`);

  const admin = await prisma.user.findUnique({
    where: { email: 'admin@company.com' },
  });
  if (!admin)
    throw new Error(
      'Expected the Super Admin user admin@company.com to exist.',
    );
  const roles = new Map(
    (await prisma.role.findMany()).map((r) => [r.name, r.id]),
  );
  for (const name of ['Employee', 'Team Leader'])
    if (!roles.has(name)) throw new Error(`Role "${name}" is missing.`);

  // ---- shifts ---------------------------------------------------------------
  const shiftIds = new Map<ShiftCode, string>();
  for (const s of SHIFTS) {
    const existing = await prisma.shift.findUnique({ where: { code: s.code } });
    if (existing) {
      shiftIds.set(s.code, existing.id);
      continue;
    }
    const created = await prisma.shift.create({
      data: {
        code: s.code,
        name: s.name,
        startTime: timeOnly(s.start),
        endTime: timeOnly(s.end),
        breakDurationMinutes: s.breakMinutes,
        lateGraceMinutes: s.grace,
        isOvernight: s.overnight,
        isActive: true,
      },
    });
    shiftIds.set(s.code, created.id);
    added('shifts', 1);
  }

  // ---- lookups: department, designation, manager, leave types ------------------
  const ops = await prisma.department.findUnique({ where: { code: 'OPS' } });
  const opse = await prisma.designation.findUnique({ where: { code: 'OPSE' } });
  const opsm = await prisma.designation.findUnique({ where: { code: 'OPSM' } });
  if (!ops || !opse)
    throw new Error(
      'Run seed:demo-data first (department OPS / designation OPSE missing).',
    );
  const opsHead = await prisma.employee.findUnique({
    where: { employeeCode: 'DEMO124' },
  });
  const leaveTypes = new Map(
    (await prisma.leaveType.findMany()).map((t) => [t.code, t.id]),
  );

  // ---- employees, users, roles -----------------------------------------------
  const existingEmployees = await prisma.employee.findMany({
    where: { employeeCode: { in: PEOPLE.map((p) => p.code) } },
    select: { id: true, employeeCode: true, userId: true },
  });
  const emp = new Map(
    existingEmployees.map((e) => [
      e.employeeCode,
      { id: e.id, userId: e.userId },
    ]),
  );
  const fresh = PEOPLE.filter((p) => !emp.has(p.code));
  if (fresh.length) {
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    for (const p of fresh)
      emp.set(p.code, { id: randomUUID(), userId: randomUUID() });

    await prisma.user.createMany({
      data: fresh.map((p) => ({
        id: emp.get(p.code)!.userId,
        email: emailOf(p),
        passwordHash,
        fullName: `${p.first} ${p.last}`,
        isActive: true,
        isVerified: true,
      })),
      skipDuplicates: true,
    });
    added('users', fresh.length);

    const leaderCode = (shift: ShiftCode) =>
      PEOPLE.find((p) => p.shift === shift && p.leader)!.code;
    for (const batch of [
      fresh.filter((p) => p.leader),
      fresh.filter((p) => !p.leader),
    ]) {
      await prisma.employee.createMany({
        data: batch.map((p) => ({
          id: emp.get(p.code)!.id,
          userId: emp.get(p.code)!.userId,
          employeeCode: p.code,
          firstName: p.first,
          lastName: p.last,
          displayName: `${p.first} ${p.last}`,
          departmentId: ops.id,
          designationId: p.leader ? (opsm ?? opse).id : opse.id,
          shiftId: shiftIds.get(p.shift),
          employmentType: 'FULL_TIME' as const,
          employmentStatus: 'ACTIVE' as const,
          joiningDate: dateOnly(p.joined),
          reportingManagerId: p.leader
            ? opsHead?.id
            : emp.get(leaderCode(p.shift))?.id,
          workLocation: `${p.city} Operations Center`,
          createdBy: admin.id,
          updatedBy: admin.id,
        })),
        skipDuplicates: true,
      });
    }
    added('employees', fresh.length);

    await prisma.employeePersonalInfo.createMany({
      data: fresh.map((p) => {
        const r = rng(`${p.code}:phone`);
        return {
          employeeId: emp.get(p.code)!.id,
          dateOfBirth: dateOnly(p.dob),
          gender: p.gender,
          maritalStatus: r() > 0.5 ? 'Married' : 'Single',
          personalEmail: `${p.first}.${p.last}`.toLowerCase() + '@mail.example',
          phone: `+91 9${Math.floor(r() * 9e8 + 1e8)}`,
          city: p.city,
          state: p.state,
          country: 'India',
          postalCode: String(560000 + Math.floor(r() * 90)),
          addressLine1: `${Math.floor(r() * 180 + 1)}, Station Road`,
        };
      }),
      skipDuplicates: true,
    });
    added('employee_personal_info', fresh.length);

    await prisma.userRole.createMany({
      data: fresh.map((p) => ({
        userId: emp.get(p.code)!.userId,
        roleId: roles.get(p.leader ? 'Team Leader' : 'Employee')!,
        assignedBy: admin.id,
        assignedAt: now,
      })),
      skipDuplicates: true,
    });
    added('user_roles', fresh.length);

    const year = Number(TODAY.slice(0, 4));
    const balances: Prisma.LeaveBalanceCreateManyInput[] = [];
    for (const p of fresh)
      for (const [type, alloc] of Object.entries(ALLOCATION)) {
        const leaveTypeId = leaveTypes.get(type);
        if (!leaveTypeId) continue;
        balances.push({
          employeeId: emp.get(p.code)!.id,
          leaveTypeId,
          year,
          allocatedDays: alloc,
          carriedForwardDays: 0,
          usedDays: 0,
          pendingDays: 0,
          remainingDays: alloc,
        });
      }
    await prisma.leaveBalance.createMany({
      data: balances,
      skipDuplicates: true,
    });
    added('leave_balances', balances.length);
  } else {
    console.log('People: already present, kept.');
  }

  // ---- one team per shift ----------------------------------------------------
  for (const s of SHIFTS) {
    const code = `OPS-${s.code}`;
    const members = PEOPLE.filter((p) => p.shift === s.code);
    const existingTeam = await prisma.team.findUnique({ where: { code } });
    if (existingTeam) {
      // The team is already there: just add anyone who is not on it yet.
      const onTeam = new Set(
        (
          await prisma.teamMember.findMany({
            where: { teamId: existingTeam.id },
            select: { employeeId: true },
          })
        ).map((m) => m.employeeId),
      );
      const missing = members.filter((p) => !onTeam.has(emp.get(p.code)!.id));
      if (missing.length) {
        await prisma.teamMember.createMany({
          data: missing.map((p) => ({
            teamId: existingTeam.id,
            employeeId: emp.get(p.code)!.id,
            joinedAt: dateOnly(p.joined),
          })),
        });
        added('team_members', missing.length);
      }
      continue;
    }
    const leader = members.find((p) => p.leader)!;
    const team = await prisma.team.create({
      data: {
        code,
        name: `Operations - ${s.name}`,
        description: `Operations crew on the ${s.name.toLowerCase()} (${s.start} - ${s.end}).`,
        departmentId: ops.id,
        teamLeaderId: emp.get(leader.code)!.id,
      },
    });
    await prisma.teamMember.createMany({
      data: members.map((p) => ({
        teamId: team.id,
        employeeId: emp.get(p.code)!.id,
        joinedAt: dateOnly(p.joined),
      })),
    });
    added('teams', 1);
    added('team_members', members.length);
  }

  // ---- attendance, work sessions, breaks ---------------------------------------
  const holidays = new Set(
    (
      await prisma.holiday.findMany({
        where: { isActive: true, isOptional: false },
      })
    ).map((h) => ymd(h.holidayDate)),
  );
  const days: string[] = [];
  const earliest = (() => {
    const d = new Date(`${TODAY}T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() - MONTHS_BACK);
    return ymd(d);
  })();
  for (let k = TODAY; k > earliest; k = addDays(k, -1))
    if (isWeekday(k) && !holidays.has(k)) days.push(k);
  days.reverse();

  const ids = PEOPLE.map((p) => emp.get(p.code)!.id);
  const have = new Set(
    (
      await prisma.attendance.findMany({
        where: {
          employeeId: { in: ids },
          attendanceDate: { gte: dateOnly(days[0]) },
        },
        select: { employeeId: true, attendanceDate: true },
      })
    ).map((a) => `${a.employeeId}:${ymd(a.attendanceDate)}`),
  );

  // ---- leave requests (past: approved / rejected / cancelled, a few pending ahead) ---------------
  const onLeave = new Set<string>();
  const leaveYear = Number(TODAY.slice(0, 4));
  const hasLeave = await prisma.leaveRequest.count({
    where: { employeeId: { in: ids } },
  });
  if (hasLeave === 0) {
    const REASONS: Record<string, string[]> = {
      CL: [
        'Family function',
        'Personal errand',
        'Bank and paperwork',
        'Child school event',
        'Relative visiting',
      ],
      SL: [
        'Fever and cold',
        'Doctor appointment',
        'Stomach infection',
        'Migraine',
        'Dental treatment',
      ],
      EL: [
        'Short trip home',
        'Wedding in the family',
        'Festival break',
        'Rest and recharge',
      ],
    };
    const reqRows: Prisma.LeaveRequestCreateManyInput[] = [];
    const appRows: Prisma.LeaveApprovalCreateManyInput[] = [];
    const used = new Map<string, { used: number; pending: number }>();
    const leaderOf = (shift: ShiftCode) => emp.get(CREW[shift].leaderCode)!.id;
    const otherLeader = (shift: ShiftCode) =>
      emp.get(CREW[shift === 'MRN' ? 'NGT' : 'MRN'].leaderCode)!.id;
    const pastDays = days.slice(0, Math.max(0, days.length - 3));
    const nextWorkday = (from: string) => {
      let k = from;
      while (!isWeekday(k) || holidays.has(k)) k = addDays(k, 1);
      return k;
    };

    for (const p of PEOPLE) {
      const eid = emp.get(p.code)!.id;
      const r = rng(`${p.code}:leave`);
      const approver = p.leader ? otherLeader(p.shift) : leaderOf(p.shift);
      const taken = new Set<string>();
      const book = (
        type: string,
        status: 'APPROVED' | 'REJECTED' | 'CANCELLED' | 'PENDING',
        range: string[],
        half: boolean,
        appliedDay: string,
      ) => {
        const leaveTypeId = leaveTypes.get(type);
        if (!leaveTypeId) return;
        const reasons = REASONS[type];
        const id = randomUUID();
        const dur = half ? 0.5 : range.length;
        reqRows.push({
          id,
          employeeId: eid,
          leaveTypeId,
          startDate: dateOnly(range[0]),
          endDate: dateOnly(range[range.length - 1]),
          durationDays: dur,
          isHalfDay: half,
          halfDayType: half ? (r() > 0.5 ? 'FIRST_HALF' : 'SECOND_HALF') : null,
          reason: reasons[Math.floor(r() * reasons.length)],
          status,
          appliedAt: at(appliedDay, 10 * 60 + Math.floor(r() * 120)),
        });
        if (status === 'APPROVED' || status === 'REJECTED') {
          const decided = addDays(range[0], -1);
          appRows.push({
            leaveRequestId: id,
            approverId: approver,
            approvalLevel: 1,
            status,
            actionedAt: at(
              decided < appliedDay ? appliedDay : decided,
              15 * 60,
            ),
            comments:
              status === 'APPROVED'
                ? 'Approved'
                : 'Not possible during this period; please re-plan.',
          });
        }
        const key = `${eid}:${type}`;
        const cur = used.get(key) ?? { used: 0, pending: 0 };
        if (status === 'APPROVED') {
          cur.used += dur;
          for (const d of range) onLeave.add(`${eid}:${d}`);
        }
        if (status === 'PENDING') cur.pending += dur;
        used.set(key, cur);
      };

      const count = 1 + Math.floor(r() * 3);
      for (let i = 0; i < count; i += 1) {
        const type = (['CL', 'CL', 'SL', 'EL'] as const)[Math.floor(r() * 4)];
        const half = r() < 0.2;
        const length = half ? 1 : 1 + Math.floor(r() * 3);
        const startIdx = Math.floor(
          r() * Math.max(1, pastDays.length - length),
        );
        const range = pastDays.slice(startIdx, startIdx + length);
        if (
          range.length === 0 ||
          range.some((d) => d < p.joined || taken.has(d))
        )
          continue;
        range.forEach((d) => taken.add(d));
        const roll = r();
        const status =
          roll < 0.74 ? 'APPROVED' : roll < 0.86 ? 'REJECTED' : 'CANCELLED';
        book(
          type,
          status,
          range,
          half,
          addDays(range[0], -(2 + Math.floor(r() * 4))),
        );
      }
      if (r() < 0.3) {
        const start = nextWorkday(addDays(TODAY, 3 + Math.floor(r() * 12)));
        const range = [start];
        if (r() < 0.5) range.push(nextWorkday(addDays(start, 1)));
        book(
          'CL',
          'PENDING',
          range,
          false,
          addDays(TODAY, -Math.floor(r() * 3)),
        );
      }
    }

    for (const part of chunk(reqRows))
      await prisma.leaveRequest.createMany({ data: part });
    for (const part of chunk(appRows))
      await prisma.leaveApproval.createMany({ data: part });
    for (const [key, v] of used) {
      const [eid, type] = key.split(':');
      await prisma.leaveBalance.updateMany({
        where: {
          employeeId: eid,
          leaveTypeId: leaveTypes.get(type)!,
          year: leaveYear,
        },
        data: {
          usedDays: v.used,
          pendingDays: v.pending,
          remainingDays: Math.max(0, ALLOCATION[type] - v.used - v.pending),
        },
      });
    }
    added('leave_requests', reqRows.length);
    added('leave_approvals', appRows.length);
  } else {
    console.log('Leave: already present, kept.');
    const approved = await prisma.leaveRequest.findMany({
      where: { employeeId: { in: ids }, status: 'APPROVED' },
    });
    for (const l of approved)
      for (let d = ymd(l.startDate); d <= ymd(l.endDate); d = addDays(d, 1))
        onLeave.add(`${l.employeeId}:${d}`);
  }

  const attRows: Prisma.AttendanceCreateManyInput[] = [];
  const sessionRows: Prisma.WorkSessionCreateManyInput[] = [];
  const breakRows: Prisma.BreakCreateManyInput[] = [];
  const lastDays = days.slice(-9);

  for (const p of PEOPLE) {
    const sh = SHIFTS.find((s) => s.code === p.shift)!;
    const eid = emp.get(p.code)!.id;
    for (const day of days) {
      if (
        day < p.joined ||
        have.has(`${eid}:${day}`) ||
        onLeave.has(`${eid}:${day}`)
      )
        continue;
      const r = rng(`${p.code}:${day}`);
      const roll = r();
      const lateChance = p.lateProne ? 0.25 : 0.07;
      // One forgotten check-out per shift, a few days back, so the audit flags have a real case.
      const forgotCheckout =
        p.code === `SHF${sh.code === 'MRN' ? 1 : 3}03` && day === lastDays[3];
      let status: 'PRESENT' | 'LATE' | 'EARLY_CHECKOUT' | 'ABSENT' =
        roll < 0.03
          ? 'ABSENT'
          : roll < 0.03 + lateChance
            ? 'LATE'
            : roll < 0.03 + lateChance + 0.05
              ? 'EARLY_CHECKOUT'
              : 'PRESENT';
      if (forgotCheckout) status = 'PRESENT';

      const attendanceId = randomUUID();
      if (status === 'ABSENT') {
        attRows.push({
          id: attendanceId,
          employeeId: eid,
          attendanceDate: dateOnly(day),
          status: 'ABSENT',
          source: 'WEB',
        });
        continue;
      }

      // Minutes after midnight of the day the shift STARTED (the night shift ends past 1440).
      const start = sh.startMin;
      const end = sh.startMin + sh.length;
      let inMin: number;
      let outMin: number;
      if (status === 'LATE') {
        inMin = start + sh.grace + 10 + Math.floor(r() * 45);
        outMin = end + Math.floor(r() * 40);
      } else if (status === 'EARLY_CHECKOUT') {
        inMin = start - Math.floor(r() * 15);
        outMin = end - (35 + Math.floor(r() * 80));
      } else {
        inMin = start - Math.floor(r() * 20);
        outMin = end + Math.floor(r() * 45) - 5;
      }
      const lateMinutes = status === 'LATE' ? inMin - start : 0;

      const checkInAt = at(day, inMin);
      if (checkInAt > now) continue; // this shift has not started yet
      let checkOutAt: Date | null = at(day, outMin);
      if (checkOutAt > now || forgotCheckout) checkOutAt = null; // still on shift (or never checked out)

      // Short tea break early in the shift, a meal break around the middle.
      const teaStart = start + 100 + Math.floor(r() * 25);
      const teaLen = 10 + Math.floor(r() * 6);
      const mealStart = start + 230 + Math.floor(r() * 30);
      const mealLen = 25 + Math.floor(r() * 15);
      const out = checkOutAt
        ? outMin
        : Math.floor((now.getTime() - at(day, 0).getTime()) / 60_000);

      const segments: Array<[number, number]> = [];
      const breaks: Array<[number, number, string]> = [];
      let cursor = inMin;
      for (const [bs, bl, label] of [
        [teaStart, teaLen, 'Tea'],
        [mealStart, mealLen, sh.code === 'NGT' ? 'Dinner' : 'Lunch'],
      ] as Array<[number, number, string]>) {
        if (out > bs + bl + 15) {
          segments.push([cursor, bs]);
          breaks.push([bs, bs + bl, label]);
          cursor = bs + bl;
        }
      }
      segments.push([cursor, out]);

      let work = 0;
      let brk = 0;
      const sessionIds: string[] = [];
      segments.forEach(([a, b], i) => {
        const id = randomUUID();
        sessionIds.push(id);
        const open = !checkOutAt && i === segments.length - 1;
        const minutes = b - a;
        if (!open) work += minutes;
        sessionRows.push({
          id,
          employeeId: eid,
          attendanceId,
          startedAt: at(day, a),
          endedAt: open ? null : at(day, b),
          durationMinutes: open ? null : minutes,
          source: 'WEB',
          activeEmployeeId: open && !forgotCheckout ? eid : null,
        });
      });
      breaks.forEach(([a, b, type], i) => {
        brk += b - a;
        breakRows.push({
          employeeId: eid,
          attendanceId,
          workSessionId: sessionIds[i],
          startedAt: at(day, a),
          endedAt: at(day, b),
          durationMinutes: b - a,
          breakType: type,
        });
      });

      attRows.push({
        id: attendanceId,
        employeeId: eid,
        attendanceDate: dateOnly(day),
        checkInAt,
        checkOutAt,
        status,
        lateMinutes,
        source: 'WEB',
        totalWorkMinutes: work,
        totalBreakMinutes: brk,
      });
    }
  }

  if (attRows.length) {
    for (const part of chunk(attRows))
      await prisma.attendance.createMany({ data: part, skipDuplicates: true });
    for (const part of chunk(sessionRows))
      await prisma.workSession.createMany({ data: part });
    for (const part of chunk(breakRows))
      await prisma.break.createMany({ data: part });
    added('attendance', attRows.length);
    added('work_sessions', sessionRows.length);
    added('breaks', breakRows.length);
  } else {
    console.log(
      'Attendance: every day in range already present, nothing added.',
    );
  }

  // ---- sign-in sessions + page visits (Activity page, "last seen") ----------------------------
  const userIds = PEOPLE.map((p) => emp.get(p.code)!.userId);
  const haveSessions = await prisma.userSession.count({
    where: { userId: { in: userIds } },
  });
  if (haveSessions === 0) {
    const userOf = new Map(
      PEOPLE.map((p) => [emp.get(p.code)!.id, emp.get(p.code)!.userId]),
    );
    const worked = await prisma.attendance.findMany({
      where: {
        employeeId: { in: ids },
        checkInAt: { not: null },
        checkOutAt: { not: null },
      },
      select: {
        employeeId: true,
        attendanceDate: true,
        checkInAt: true,
        checkOutAt: true,
      },
    });
    const PAGES: Array<[string, string]> = [
      ['/dashboard', 'Dashboard'],
      ['/attendance', 'Attendance'],
      ['/leave', 'Leave'],
      ['/my-team', 'My Team'],
      ['/calendar', 'Holidays & Events'],
      ['/chat', 'Chat'],
      ['/policies', 'Policies'],
    ];
    const sessionRows: Prisma.UserSessionCreateManyInput[] = [];
    const visitRows: Prisma.PageVisitCreateManyInput[] = [];
    for (const a of worked) {
      const userId = userOf.get(a.employeeId)!;
      const r = rng(`${a.employeeId}:${ymd(a.attendanceDate)}:session`);
      const startedAt = new Date(
        a.checkInAt!.getTime() + Math.floor(r() * 5) * 60_000,
      );
      const endedAt = a.checkOutAt!;
      const sessionId = randomUUID();
      sessionRows.push({
        id: sessionId,
        userId,
        startedAt,
        lastActiveAt: endedAt,
        endedAt,
        currentPath: '/dashboard',
        status: 'ENDED',
      });
      let cursor = startedAt.getTime();
      const visits = 4 + Math.floor(r() * 3);
      for (let v = 0; v < visits && cursor < endedAt.getTime(); v += 1) {
        const [url, pageName] = PAGES[Math.floor(r() * PAGES.length)];
        const minutes = 5 + Math.floor(r() * 50);
        const leftAt = Math.min(cursor + minutes * 60_000, endedAt.getTime());
        visitRows.push({
          userId,
          sessionId,
          url,
          pageName,
          visitedAt: new Date(cursor),
          leftAt: new Date(leftAt),
          durationSeconds: Math.round((leftAt - cursor) / 1000),
        });
        cursor = leftAt + Math.floor(r() * 40) * 60_000;
      }
    }
    for (const part of chunk(sessionRows))
      await prisma.userSession.createMany({ data: part });
    for (const part of chunk(visitRows))
      await prisma.pageVisit.createMany({ data: part });
    added('user_sessions', sessionRows.length);
    added('page_visits', visitRows.length);
  }

  console.log('\nAdded:');
  const entries = Object.entries(tally);
  const width = Math.max(...entries.map(([k]) => k.length), 5);
  for (const [table, count] of entries)
    console.log(`  ${table.padEnd(width)}  ${count}`);
  if (!entries.length) console.log('  (nothing: everything was already there)');
  console.log(`\nShift logins (password ${DEMO_PASSWORD}):`);
  for (const p of PEOPLE.filter((x) => x.leader || x.lateProne))
    console.log(
      `  ${emailOf(p).padEnd(44)} ${p.shift}  ${p.leader ? 'Team Leader' : 'Employee'}  ${p.first} ${p.last}`,
    );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
