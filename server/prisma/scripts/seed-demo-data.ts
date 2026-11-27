/**
 * Demo data for a walkthrough: fills every module of the app with realistic,
 * clearly labelled sample data so each page has something to show.
 *
 * Adds, for a fictional Indian company: departments, designations, shifts,
 * 20 employees with logins, teams, 44 weekdays (about two months) of attendance (with work
 * sessions and breaks), leave types, balances and requests in every status,
 * holidays and events, six client projects with boards, tasks and comments,
 * clients, invoices and payments, assets with assignments, maintenance and
 * requests, chat, notifications, sticky notes, audit flags, onboarding and
 * exit cases, and some page-visit history for the Activity page.
 *
 * ADD ONLY and safe to run twice: nothing existing is deleted, and the only thing it ever
 * changes is the dates of demo leave requests that are still pending after their dates passed
 * (they are moved to the coming days so the approvals queue stays believable), and
 * every section skips itself when its demo records are already there (the
 * attendance section only adds days that are missing, so running it again on
 * the day of the demo brings it up to date). It does not touch payroll.
 *
 * Everything is recognisable: emails end in @bigwigs-demo.test, employee codes
 * are DEMO101 and up, projects use their own codes, serial numbers start with
 * DMO-. All demo logins use the password Demo@12345.
 *
 *   npm run seed:demo-data -- --yes
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { Prisma, PrismaClient } from '../../generated/prisma/client';

const DEMO_DOMAIN = 'bigwigs-demo.test';
const DEMO_PASSWORD = 'Demo@12345';
const TIMEZONE = 'Asia/Kolkata';

// --- tiny helpers ------------------------------------------------------------

const tally: Record<string, number> = {};
const added = (table: string, count: number) => {
  if (count > 0) tally[table] = (tally[table] ?? 0) + count;
};
const log = (message = '') => console.log(message);

const chunk = <T>(rows: T[], size = 400): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < rows.length; i += size) out.push(rows.slice(i, i + size));
  return out;
};

const hash = (text: string) => {
  let h = 2166136261;
  for (const c of text) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
/** Repeatable "random": the same seed always gives the same numbers. */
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

const ymd = (d: Date) => d.toISOString().slice(0, 10);
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(
  new Date(),
);
const addDays = (key: string, n: number) => {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return ymd(d);
};
const dow = (key: string) => new Date(`${key}T00:00:00Z`).getUTCDay();
const isWeekday = (key: string) => dow(key) >= 1 && dow(key) <= 5;
const nextWeekday = (key: string) => {
  let k = key;
  while (!isWeekday(k)) k = addDays(k, 1);
  return k;
};
/** The date `count` weekdays after `key` (key itself counts as day 1). */
const weekdaysFrom = (key: string, count: number) => {
  let k = nextWeekday(key);
  for (let i = 1; i < count; i += 1) k = nextWeekday(addDays(k, 1));
  return k;
};
const dateOnly = (key: string) => new Date(`${key}T00:00:00Z`);
/** `minutes` after midnight (Asia/Kolkata) on the given day. */
const at = (key: string, minutes: number) =>
  new Date(new Date(`${key}T00:00:00+05:30`).getTime() + minutes * 60_000);
const timeOnly = (hhmm: string) => new Date(`1970-01-01T${hhmm}:00Z`);
const money = (n: number) => Math.round(n * 100) / 100;
const pick = <T>(r: () => number, items: T[]) =>
  items[Math.floor(r() * items.length)];

// --- the people --------------------------------------------------------------

type RoleName = 'Employee' | 'Team Leader' | 'Project Manager' | 'HR';
type ShiftCode = 'GEN' | 'EAR' | 'FLX';
type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERN';

interface Person {
  code: string;
  first: string;
  last: string;
  dept: 'ENG' | 'HR' | 'SAL' | 'FIN' | 'OPS' | 'DSN';
  desig: string;
  role: RoleName;
  mgr?: string;
  joined: string;
  shift: ShiftCode;
  city: string;
  state: string;
  gender: string;
  dob: string;
  type?: EmploymentType;
  /** Arrives late more often than the others. */
  lateProne?: boolean;
}

const P = (
  code: number,
  first: string,
  last: string,
  dept: Person['dept'],
  desig: string,
  role: RoleName,
  mgr: number | undefined,
  joined: string,
  shift: ShiftCode,
  city: string,
  state: string,
  gender: string,
  dob: string,
  extra: Partial<Person> = {},
): Person => ({
  code: `DEMO${code}`,
  first,
  last,
  dept,
  desig,
  role,
  mgr: mgr ? `DEMO${mgr}` : undefined,
  joined,
  shift,
  city,
  state,
  gender,
  dob,
  ...extra,
});

const ALL_PEOPLE: Person[] = [
  P(
    101,
    'Vikram',
    'Rao',
    'ENG',
    'ENGM',
    'Project Manager',
    undefined,
    '2022-04-11',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1986-03-14',
  ),
  P(
    102,
    'Ananya',
    'Krishnan',
    'ENG',
    'SSE',
    'Team Leader',
    101,
    '2022-09-05',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1991-07-22',
  ),
  P(
    103,
    'Rahul',
    'Verma',
    'ENG',
    'SE',
    'Employee',
    102,
    '2023-06-19',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1995-01-30',
  ),
  P(
    104,
    'Sneha',
    'Patil',
    'ENG',
    'SE',
    'Employee',
    102,
    '2024-01-08',
    'GEN',
    'Pune',
    'Maharashtra',
    'Female',
    '1997-11-05',
  ),
  P(
    105,
    'Arjun',
    'Reddy',
    'ENG',
    'DEVOPS',
    'Employee',
    102,
    '2023-11-13',
    'EAR',
    'Hyderabad',
    'Telangana',
    'Male',
    '1994-05-18',
  ),
  P(
    106,
    'Karthik',
    'Subramanian',
    'ENG',
    'SSE',
    'Team Leader',
    101,
    '2022-12-01',
    'GEN',
    'Chennai',
    'Tamil Nadu',
    'Male',
    '1990-09-09',
  ),
  P(
    107,
    'Pooja',
    'Sharma',
    'ENG',
    'SE',
    'Employee',
    106,
    '2024-03-18',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1998-02-27',
  ),
  P(
    108,
    'Imran',
    'Sheikh',
    'ENG',
    'SE',
    'Employee',
    106,
    '2024-08-05',
    'FLX',
    'Pune',
    'Maharashtra',
    'Male',
    '1996-12-12',
    { lateProne: true },
  ),
  P(
    109,
    'Nisha',
    'Gupta',
    'ENG',
    'QA',
    'Team Leader',
    101,
    '2023-02-20',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1992-06-03',
  ),
  P(
    110,
    'Dev',
    'Malhotra',
    'ENG',
    'QA',
    'Employee',
    109,
    '2024-05-27',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1998-08-21',
  ),
  P(
    111,
    'Lavanya',
    'Menon',
    'ENG',
    'QA',
    'Employee',
    109,
    '2026-10-05',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '2003-04-16',
    { type: 'INTERN' },
  ),
  P(
    112,
    'Ishita',
    'Banerjee',
    'DSN',
    'PDES',
    'Team Leader',
    undefined,
    '2022-07-18',
    'FLX',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1989-10-02',
  ),
  P(
    113,
    'Rohit',
    'Nambiar',
    'DSN',
    'UIUX',
    'Employee',
    112,
    '2024-02-12',
    'FLX',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1997-03-25',
    { lateProne: true },
  ),
  P(
    114,
    'Tanvi',
    'Joshi',
    'DSN',
    'UIUX',
    'Employee',
    112,
    '2025-04-07',
    'FLX',
    'Pune',
    'Maharashtra',
    'Female',
    '1999-09-30',
    { type: 'CONTRACT' },
  ),
  P(
    115,
    'Meenakshi',
    'Pillai',
    'HR',
    'HRM',
    'HR',
    undefined,
    '2021-10-04',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1988-01-19',
  ),
  P(
    116,
    'Farhan',
    'Qureshi',
    'HR',
    'HRE',
    'Employee',
    115,
    '2026-10-12',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1998-05-08',
  ),
  P(
    117,
    'Siddharth',
    'Kapoor',
    'SAL',
    'SALM',
    'Team Leader',
    undefined,
    '2022-03-14',
    'GEN',
    'Mumbai',
    'Maharashtra',
    'Male',
    '1987-12-01',
  ),
  P(
    118,
    'Aditi',
    'Chawla',
    'SAL',
    'SALE',
    'Employee',
    117,
    '2023-09-11',
    'GEN',
    'Mumbai',
    'Maharashtra',
    'Female',
    '1996-04-14',
  ),
  P(
    119,
    'Manish',
    'Tiwari',
    'SAL',
    'SALE',
    'Employee',
    117,
    '2024-06-03',
    'GEN',
    'Pune',
    'Maharashtra',
    'Male',
    '1995-10-26',
  ),
  P(
    120,
    'Kavya',
    'Hegde',
    'SAL',
    'ACCM',
    'Employee',
    117,
    '2023-04-24',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1994-02-11',
  ),
  P(
    121,
    'Rajesh',
    'Agarwal',
    'FIN',
    'FINM',
    'Team Leader',
    undefined,
    '2021-12-06',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1985-08-15',
  ),
  P(
    122,
    'Shruti',
    'Desai',
    'FIN',
    'ACCT',
    'Employee',
    121,
    '2023-01-16',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1993-11-23',
  ),
  P(
    123,
    'Prakash',
    'Naidu',
    'FIN',
    'ACCT',
    'Employee',
    121,
    '2024-10-14',
    'GEN',
    'Chennai',
    'Tamil Nadu',
    'Male',
    '1996-07-07',
  ),
  P(
    124,
    'Deepa',
    'Venkatesh',
    'OPS',
    'OPSM',
    'Project Manager',
    undefined,
    '2022-05-30',
    'EAR',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1988-09-18',
  ),
  P(
    125,
    'Sanjay',
    'Bhatt',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2024-04-15',
    'EAR',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1995-03-09',
  ),
  P(
    126,
    'Harini',
    'Chandran',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2023-08-21',
    'EAR',
    'Chennai',
    'Tamil Nadu',
    'Female',
    '1996-06-28',
  ),
  P(
    127,
    'Ajay',
    'Thakur',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2022-11-07',
    'EAR',
    'Pune',
    'Maharashtra',
    'Male',
    '1992-12-20',
  ),
  // Second batch (128+): a fuller directory, so lists paginate and every department has depth.
  P(
    128,
    'Arnav',
    'Bhatia',
    'ENG',
    'SE',
    'Employee',
    102,
    '2023-03-13',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1996-04-11',
  ),
  P(
    129,
    'Divya',
    'Menon',
    'ENG',
    'SE',
    'Employee',
    102,
    '2024-07-01',
    'GEN',
    'Kochi',
    'Kerala',
    'Female',
    '1999-01-23',
  ),
  P(
    130,
    'Kunal',
    'Sethi',
    'ENG',
    'SSE',
    'Employee',
    106,
    '2022-10-17',
    'GEN',
    'Pune',
    'Maharashtra',
    'Male',
    '1993-08-30',
  ),
  P(
    131,
    'Myra',
    'Iyer',
    'ENG',
    'QA',
    'Employee',
    109,
    '2025-02-10',
    'GEN',
    'Chennai',
    'Tamil Nadu',
    'Female',
    '1998-12-04',
  ),
  P(
    132,
    'Rishi',
    'Dutta',
    'ENG',
    'DEVOPS',
    'Employee',
    102,
    '2023-05-08',
    'EAR',
    'Hyderabad',
    'Telangana',
    'Male',
    '1995-06-17',
    { lateProne: true },
  ),
  P(
    133,
    'Zoya',
    'Khan',
    'ENG',
    'SE',
    'Employee',
    106,
    '2026-09-14',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '2001-03-09',
    { type: 'INTERN' },
  ),
  P(
    134,
    'Neel',
    'Shah',
    'ENG',
    'SE',
    'Employee',
    102,
    '2024-11-04',
    'FLX',
    'Mumbai',
    'Maharashtra',
    'Male',
    '1997-09-21',
  ),
  P(
    135,
    'Anika',
    'Rao',
    'ENG',
    'QA',
    'Employee',
    109,
    '2023-08-28',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1996-05-15',
  ),
  P(
    136,
    'Vivaan',
    'Bose',
    'DSN',
    'UIUX',
    'Employee',
    112,
    '2025-06-16',
    'FLX',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1998-11-02',
  ),
  P(
    137,
    'Riya',
    'Kulkarni',
    'DSN',
    'UIUX',
    'Employee',
    112,
    '2026-08-24',
    'FLX',
    'Pune',
    'Maharashtra',
    'Female',
    '2002-07-19',
    { type: 'CONTRACT' },
  ),
  P(
    138,
    'Aditya',
    'Menon',
    'HR',
    'HRE',
    'Employee',
    115,
    '2024-04-22',
    'GEN',
    'Kochi',
    'Kerala',
    'Male',
    '1997-02-13',
  ),
  P(
    139,
    'Sana',
    'Ali',
    'HR',
    'HRE',
    'Employee',
    115,
    '2025-09-01',
    'GEN',
    'Hyderabad',
    'Telangana',
    'Female',
    '1999-10-06',
  ),
  P(
    140,
    'Yash',
    'Pandey',
    'SAL',
    'SALE',
    'Employee',
    117,
    '2023-12-04',
    'GEN',
    'Mumbai',
    'Maharashtra',
    'Male',
    '1995-03-27',
  ),
  P(
    141,
    'Ira',
    'Saxena',
    'SAL',
    'SALE',
    'Employee',
    117,
    '2024-09-09',
    'GEN',
    'Pune',
    'Maharashtra',
    'Female',
    '1998-04-08',
  ),
  P(
    142,
    'Tarun',
    'Mishra',
    'SAL',
    'ACCM',
    'Employee',
    117,
    '2022-08-01',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1991-12-29',
  ),
  P(
    143,
    'Pranav',
    'Joshi',
    'SAL',
    'SALE',
    'Employee',
    117,
    '2026-10-12',
    'GEN',
    'Mumbai',
    'Maharashtra',
    'Male',
    '2000-06-14',
  ),
  P(
    144,
    'Gauri',
    'Kamath',
    'FIN',
    'ACCT',
    'Employee',
    121,
    '2023-07-17',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '1994-09-05',
  ),
  P(
    145,
    'Mohit',
    'Arora',
    'FIN',
    'ACCT',
    'Employee',
    121,
    '2025-01-20',
    'GEN',
    'Chennai',
    'Tamil Nadu',
    'Male',
    '1996-01-31',
  ),
  P(
    146,
    'Bhavna',
    'Reddy',
    'FIN',
    'ACCT',
    'Employee',
    121,
    '2024-03-04',
    'GEN',
    'Hyderabad',
    'Telangana',
    'Female',
    '1997-08-16',
    { type: 'PART_TIME' },
  ),
  P(
    147,
    'Ritesh',
    'Kumar',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2023-10-09',
    'EAR',
    'Bengaluru',
    'Karnataka',
    'Male',
    '1993-05-22',
  ),
  P(
    148,
    'Lakshmi',
    'Prasad',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2024-12-02',
    'EAR',
    'Chennai',
    'Tamil Nadu',
    'Female',
    '1998-02-25',
  ),
  P(
    149,
    'Dhruv',
    'Chopra',
    'OPS',
    'OPSE',
    'Employee',
    124,
    '2025-05-12',
    'EAR',
    'Pune',
    'Maharashtra',
    'Male',
    '1997-10-10',
    { lateProne: true },
  ),
  P(
    150,
    'Nandini',
    'Pillai',
    'ENG',
    'SE',
    'Employee',
    106,
    '2025-10-06',
    'GEN',
    'Bengaluru',
    'Karnataka',
    'Female',
    '2000-01-18',
  ),
  P(
    151,
    'Omkar',
    'Patil',
    'ENG',
    'DEVOPS',
    'Employee',
    102,
    '2024-02-19',
    'EAR',
    'Pune',
    'Maharashtra',
    'Male',
    '1994-07-04',
  ),
];

/**
 * A 20-person directory (all six departments). The full sample list above has 51; every reference to
 * someone who is not kept is pointed at a kept person from the same department, so teams, projects,
 * leave, assets and so on all still line up.
 */
const KEEP = [
  101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 112, 113, 115, 117, 118,
  121, 122, 124, 125, 126,
];
const PEOPLE: Person[] = ALL_PEOPLE.filter((p) =>
  KEEP.includes(Number(p.code.slice(4))),
);
const numberOf = (n: number) => ALL_PEOPLE.find((p) => p.code === `DEMO${n}`);
const remap = (n: number): number => {
  if (KEEP.includes(n)) return n;
  const dept = numberOf(n)?.dept;
  const pool = PEOPLE.filter(
    (p) => p.dept === dept && p.role === 'Employee',
  ).map((p) => Number(p.code.slice(4)));
  const fallback = pool.length ? pool : KEEP;
  return fallback[n % fallback.length];
};
const uniqueRemapped = (numbers: number[]) => [...new Set(numbers.map(remap))];

const emailOf = (p: Person) =>
  `${p.first}.${p.last}@${DEMO_DOMAIN}`.toLowerCase();

const DEPARTMENTS = [
  {
    code: 'HR',
    name: 'Human Resources',
    description: 'People operations, hiring and policy',
  },
  {
    code: 'SAL',
    name: 'Sales',
    description: 'Client acquisition and account management',
  },
  {
    code: 'FIN',
    name: 'Finance',
    description: 'Accounts, billing and payroll finance',
  },
  {
    code: 'OPS',
    name: 'Operations',
    description: 'Facilities, procurement and delivery operations',
  },
  { code: 'DSN', name: 'Design', description: 'Product and brand design' },
];

const DESIGNATIONS: Array<[string, string]> = [
  ['ENGM', 'Engineering Manager'],
  ['SSE', 'Senior Software Engineer'],
  ['DEVOPS', 'DevOps Engineer'],
  ['QA', 'QA Engineer'],
  ['PDES', 'Lead Product Designer'],
  ['UIUX', 'UI/UX Designer'],
  ['HRM', 'HR Manager'],
  ['HRE', 'HR Executive'],
  ['SALM', 'Sales Manager'],
  ['SALE', 'Sales Executive'],
  ['ACCM', 'Account Manager'],
  ['FINM', 'Finance Manager'],
  ['ACCT', 'Accountant'],
  ['OPSM', 'Operations Manager'],
  ['OPSE', 'Operations Executive'],
];

const SHIFTS: Array<{
  code: ShiftCode;
  name: string;
  start: string;
  end: string;
  grace: number;
  breakMin: number;
}> = [
  {
    code: 'EAR',
    name: 'Early Shift',
    start: '08:00',
    end: '17:00',
    grace: 10,
    breakMin: 45,
  },
  {
    code: 'FLX',
    name: 'Flexi Shift',
    start: '10:00',
    end: '19:00',
    grace: 15,
    breakMin: 45,
  },
];
const SHIFT_MINUTES: Record<
  ShiftCode,
  { start: number; end: number; grace: number }
> = {
  GEN: { start: 540, end: 1080, grace: 0 },
  EAR: { start: 480, end: 1020, grace: 10 },
  FLX: { start: 600, end: 1140, grace: 15 },
};

const TEAMS: Array<{
  code: string;
  name: string;
  description: string;
  dept: Person['dept'];
  leader: number;
  members: number[];
}> = [
  {
    code: 'PLAT',
    name: 'Platform Engineering',
    description: 'Core APIs, infrastructure and deployments',
    dept: 'ENG',
    leader: 102,
    members: [103, 104, 105],
  },
  {
    code: 'FEND',
    name: 'Frontend Guild',
    description: 'Web and mobile interfaces',
    dept: 'ENG',
    leader: 106,
    members: [107, 108],
  },
  {
    code: 'QAREL',
    name: 'QA & Release',
    description: 'Test automation and release readiness',
    dept: 'ENG',
    leader: 109,
    members: [110, 111],
  },
  {
    code: 'DSTUD',
    name: 'Design Studio',
    description: 'Product design, research and brand',
    dept: 'DSN',
    leader: 112,
    members: [113, 114],
  },
  {
    code: 'SALNORTH',
    name: 'Sales West & South',
    description: 'Enterprise accounts and renewals',
    dept: 'SAL',
    leader: 117,
    members: [118, 119, 120],
  },
  {
    code: 'FINOPS',
    name: 'Finance Operations',
    description: 'Invoicing, collections and month-end close',
    dept: 'FIN',
    leader: 121,
    members: [122, 123],
  },
  {
    code: 'PEOPLEOPS',
    name: 'People Operations',
    description: 'Hiring, onboarding, policy and employee support',
    dept: 'HR',
    leader: 115,
    members: [116, 138, 139],
  },
  {
    code: 'DELOPS',
    name: 'Delivery Operations',
    description: 'Facilities, procurement and delivery coordination',
    dept: 'OPS',
    leader: 124,
    members: [125, 126, 127, 147, 148, 149],
  },
];

/** People from the second batch (128+) joining the teams above, by team code. */
const TEAM_ADDITIONS: Record<string, number[]> = {
  PLAT: [128, 132, 134, 151],
  FEND: [129, 130, 133, 150],
  QAREL: [131, 135],
  DSTUD: [136, 137],
  SALNORTH: [140, 141, 142, 143],
  FINOPS: [144, 145, 146],
};

/** The same people on projects, by project code. */
const PROJECT_ADDITIONS: Record<
  string,
  Array<[number, 'MANAGER' | 'MEMBER' | 'VIEWER']>
> = {
  'NWL-OMS': [
    [128, 'MEMBER'],
    [134, 'MEMBER'],
    [151, 'MEMBER'],
    [130, 'MEMBER'],
  ],
  'ZHS-APP': [
    [129, 'MEMBER'],
    [133, 'MEMBER'],
    [150, 'MEMBER'],
    [136, 'MEMBER'],
  ],
  'BOR-ECOM': [
    [136, 'MEMBER'],
    [137, 'MEMBER'],
    [141, 'VIEWER'],
  ],
  'SET-LMS': [
    [131, 'MEMBER'],
    [135, 'MEMBER'],
    [132, 'MEMBER'],
  ],
  'KMW-ERP': [
    [130, 'MEMBER'],
    [151, 'MEMBER'],
    [147, 'VIEWER'],
  ],
  'AFS-DASH': [
    [134, 'MEMBER'],
    [144, 'VIEWER'],
    [145, 'VIEWER'],
  ],
};

// --- leave -------------------------------------------------------------------

const LEAVE_TYPES = [
  {
    code: 'SL',
    name: 'Sick Leave',
    description: 'Illness or medical appointments',
    days: 8,
    paid: true,
  },
  {
    code: 'EL',
    name: 'Earned Leave',
    description: 'Planned time off, accrued through the year',
    days: 15,
    paid: true,
  },
  {
    code: 'CO',
    name: 'Comp Off',
    description: 'Time off for working on a weekend or holiday',
    days: 3,
    paid: true,
  },
];
const ALLOCATION: Record<string, number> = { CL: 12, SL: 8, EL: 15, CO: 3 };

interface LeaveSpec {
  who: number;
  type: 'CL' | 'SL' | 'EL' | 'CO';
  /** Start, as days from today. */
  from: number;
  days: number;
  status: 'APPROVED' | 'REJECTED' | 'PENDING' | 'CANCELLED' | 'SENT_BACK';
  reason: string;
  note?: string;
  half?: 'FIRST_HALF' | 'SECOND_HALF';
}
const LEAVES: LeaveSpec[] = [
  {
    who: 103,
    type: 'CL',
    from: -20,
    days: 1,
    status: 'APPROVED',
    reason: 'Family function',
    note: 'Approved. Enjoy!',
  },
  {
    who: 104,
    type: 'SL',
    from: -14,
    days: 2,
    status: 'APPROVED',
    reason: 'Viral fever, doctor advised rest',
    note: 'Take care.',
  },
  {
    who: 107,
    type: 'EL',
    from: -35,
    days: 5,
    status: 'APPROVED',
    reason: 'Trip to Coorg with family',
  },
  {
    who: 110,
    type: 'CL',
    from: -9,
    days: 1,
    status: 'APPROVED',
    reason: 'Bank work in the morning',
    half: 'FIRST_HALF',
  },
  {
    who: 113,
    type: 'SL',
    from: -6,
    days: 1,
    status: 'APPROVED',
    reason: 'Dental appointment',
  },
  {
    who: 118,
    type: 'EL',
    from: -28,
    days: 3,
    status: 'APPROVED',
    reason: "Cousin's wedding in Jaipur",
  },
  {
    who: 122,
    type: 'CL',
    from: -17,
    days: 1,
    status: 'APPROVED',
    reason: 'Home registration formalities',
  },
  {
    who: 125,
    type: 'CL',
    from: -3,
    days: 1,
    status: 'APPROVED',
    reason: 'Personal errand',
  },
  {
    who: 102,
    type: 'EL',
    from: -45,
    days: 4,
    status: 'APPROVED',
    reason: 'Diwali travel home',
  },
  {
    who: 112,
    type: 'CL',
    from: -24,
    days: 2,
    status: 'APPROVED',
    reason: 'Design conference in Goa',
  },
  {
    who: 119,
    type: 'SL',
    from: -11,
    days: 1,
    status: 'APPROVED',
    reason: 'Migraine',
  },
  {
    who: 121,
    type: 'EL',
    from: -50,
    days: 5,
    status: 'APPROVED',
    reason: 'Annual vacation',
  },
  {
    who: 108,
    type: 'CL',
    from: -8,
    days: 2,
    status: 'REJECTED',
    reason: 'Personal work',
    note: 'Release week: please plan this after the 30th.',
  },
  {
    who: 120,
    type: 'EL',
    from: -15,
    days: 3,
    status: 'REJECTED',
    reason: 'Short break',
    note: 'Quarter-end renewals are due; can we move this to November?',
  },
  {
    who: 114,
    type: 'CL',
    from: -2,
    days: 1,
    status: 'SENT_BACK',
    reason: 'Need a day off',
    note: 'Please add the reason and a backup contact.',
  },
  {
    who: 123,
    type: 'CL',
    from: 4,
    days: 1,
    status: 'CANCELLED',
    reason: 'Plans changed',
  },
  {
    who: 105,
    type: 'CL',
    from: 3,
    days: 2,
    status: 'PENDING',
    reason: "Sister's engagement ceremony",
  },
  {
    who: 106,
    type: 'EL',
    from: 8,
    days: 4,
    status: 'PENDING',
    reason: 'Family pilgrimage',
  },
  {
    who: 109,
    type: 'SL',
    from: 1,
    days: 1,
    status: 'PENDING',
    reason: 'Scheduled health check-up',
  },
  {
    who: 117,
    type: 'EL',
    from: 12,
    days: 5,
    status: 'PENDING',
    reason: 'Vacation abroad',
  },
  {
    who: 118,
    type: 'CL',
    from: 2,
    days: 1,
    status: 'PENDING',
    reason: 'Visa appointment',
  },
  {
    who: 124,
    type: 'EL',
    from: 15,
    days: 3,
    status: 'PENDING',
    reason: 'Long weekend getaway',
  },
  {
    who: 126,
    type: 'CL',
    from: 5,
    days: 1,
    status: 'PENDING',
    reason: 'Moving house',
  },
  {
    who: 113,
    type: 'CL',
    from: 7,
    days: 2,
    status: 'PENDING',
    reason: "Friend's wedding",
  },
  {
    who: 107,
    type: 'SL',
    from: 2,
    days: 1,
    status: 'PENDING',
    reason: 'Not feeling well, may need a day',
  },
  {
    who: 111,
    type: 'CL',
    from: 6,
    days: 1,
    status: 'PENDING',
    reason: 'College convocation rehearsal',
    half: 'SECOND_HALF',
  },
];

/** Leave for the second batch of people (128+), added only when those people are first created. */
const EXTRA_LEAVES: LeaveSpec[] = [
  {
    who: 128,
    type: 'CL',
    from: -18,
    days: 1,
    status: 'APPROVED',
    reason: 'Moving apartments',
    note: 'Approved.',
  },
  {
    who: 130,
    type: 'SL',
    from: -12,
    days: 2,
    status: 'APPROVED',
    reason: 'Food poisoning, doctor advised rest',
    note: 'Get well soon.',
  },
  {
    who: 131,
    type: 'CL',
    from: -7,
    days: 1,
    status: 'APPROVED',
    reason: 'Passport office appointment',
    half: 'FIRST_HALF',
  },
  {
    who: 134,
    type: 'EL',
    from: -30,
    days: 4,
    status: 'APPROVED',
    reason: 'Trip to Rishikesh',
  },
  {
    who: 136,
    type: 'CL',
    from: -10,
    days: 1,
    status: 'APPROVED',
    reason: "Sibling's graduation ceremony",
  },
  {
    who: 140,
    type: 'EL',
    from: -25,
    days: 3,
    status: 'APPROVED',
    reason: 'Family function in Nashik',
  },
  {
    who: 144,
    type: 'SL',
    from: -5,
    days: 1,
    status: 'APPROVED',
    reason: 'Seasonal flu',
  },
  {
    who: 147,
    type: 'CL',
    from: -13,
    days: 1,
    status: 'APPROVED',
    reason: 'Vehicle registration work at the RTO',
  },
  {
    who: 132,
    type: 'CL',
    from: -9,
    days: 2,
    status: 'REJECTED',
    reason: 'Personal work',
    note: 'Release freeze this week. Please plan it after the 30th.',
  },
  {
    who: 142,
    type: 'EL',
    from: -16,
    days: 5,
    status: 'REJECTED',
    reason: 'Extended break',
    note: 'Quarter-end renewals are due; can we move this to next month?',
  },
  {
    who: 138,
    type: 'CL',
    from: -2,
    days: 1,
    status: 'SENT_BACK',
    reason: 'Need a day off',
    note: 'Please add a reason and a backup contact.',
  },
  {
    who: 149,
    type: 'CL',
    from: 5,
    days: 1,
    status: 'CANCELLED',
    reason: 'Plans changed',
  },
  {
    who: 129,
    type: 'CL',
    from: 2,
    days: 1,
    status: 'PENDING',
    reason: "Cousin's engagement ceremony",
  },
  {
    who: 135,
    type: 'SL',
    from: 1,
    days: 1,
    status: 'PENDING',
    reason: 'Dentist appointment',
  },
  {
    who: 139,
    type: 'EL',
    from: 9,
    days: 4,
    status: 'PENDING',
    reason: 'Hometown visit for Diwali',
  },
  {
    who: 141,
    type: 'CL',
    from: 3,
    days: 2,
    status: 'PENDING',
    reason: 'House shifting',
  },
  {
    who: 145,
    type: 'EL',
    from: 11,
    days: 3,
    status: 'PENDING',
    reason: 'Family trip to Goa',
  },
  {
    who: 148,
    type: 'CL',
    from: 6,
    days: 1,
    status: 'PENDING',
    reason: 'Bank and property paperwork',
  },
  {
    who: 151,
    type: 'EL',
    from: 14,
    days: 5,
    status: 'PENDING',
    reason: 'Annual vacation',
  },
];

// --- holidays and events -----------------------------------------------------

const HOLIDAYS: Array<
  [string, string, 'NATIONAL' | 'PUBLIC' | 'RESTRICTED' | 'COMPANY', boolean]
> = [
  ["New Year's Day", '2026-01-01', 'PUBLIC', false],
  ['Republic Day', '2026-01-26', 'NATIONAL', false],
  ['Maha Shivaratri', '2026-02-15', 'RESTRICTED', true],
  ['Holi', '2026-03-04', 'PUBLIC', false],
  ['Ugadi / Gudi Padwa', '2026-03-19', 'RESTRICTED', true],
  ['Eid al-Fitr', '2026-03-21', 'PUBLIC', false],
  ['Good Friday', '2026-04-03', 'PUBLIC', false],
  ['Dr. Ambedkar Jayanti', '2026-04-14', 'PUBLIC', false],
  ['May Day', '2026-05-01', 'COMPANY', false],
  ['Eid al-Adha', '2026-05-27', 'PUBLIC', false],
  ['Muharram', '2026-06-26', 'RESTRICTED', true],
  ['Company Foundation Day', '2026-07-15', 'COMPANY', false],
  ['Diwali (Lakshmi Puja)', '2026-11-08', 'PUBLIC', false],
  ['Bhai Dooj', '2026-11-10', 'RESTRICTED', true],
  ['Guru Nanak Jayanti', '2026-11-24', 'RESTRICTED', true],
  ['Christmas', '2026-12-25', 'PUBLIC', false],
];

const EVENTS: Array<{
  title: string;
  description: string;
  from: number;
  start: string;
  hours: number;
  location: string;
  attendees: number[];
}> = [
  {
    title: 'Quarterly All-Hands',
    description:
      'Company results, roadmap for Q4 and open Q&A with the leadership team.',
    from: 9,
    start: '16:00',
    hours: 1.5,
    location: 'Auditorium, Bengaluru HQ',
    attendees: [101, 102, 106, 109, 112, 115, 117, 121, 124],
  },
  {
    title: 'Tech Talk: Scaling Postgres',
    description:
      'Indexing, connection pooling and query plans, with live examples from our own systems.',
    from: 4,
    start: '15:30',
    hours: 1,
    location: 'Training Room 2',
    attendees: [102, 103, 104, 105, 106, 107, 108, 110],
  },
  {
    title: 'Design Critique Friday',
    description:
      'Open review of the storefront redesign and the patient app flows.',
    from: 3,
    start: '17:00',
    hours: 1,
    location: 'Design Studio',
    attendees: [112, 113, 114, 107],
  },
  {
    title: 'Diwali Celebration & Lunch',
    description:
      'Rangoli competition, sweets and a team lunch. Families welcome after 2 pm.',
    from: 14,
    start: '12:30',
    hours: 3,
    location: 'Cafeteria',
    attendees: [115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125],
  },
  {
    title: 'New Joiner Orientation',
    description:
      'Welcome session for October joiners: tools, policies and meet your buddy.',
    from: 1,
    start: '10:30',
    hours: 2,
    location: 'Training Room 1',
    attendees: [111, 116, 115],
  },
  {
    title: 'Annual Day & Awards Night',
    description: 'Recognition awards, performances and dinner.',
    from: 40,
    start: '18:30',
    hours: 4,
    location: 'Taj Convention Hall, Bengaluru',
    attendees: [
      101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 112, 113, 115, 117, 118,
      121, 124,
    ],
  },
  {
    title: 'Hackathon: Build Week',
    description:
      'Teams of four, 24 hours, one theme: make onboarding delightful.',
    from: -12,
    start: '10:00',
    hours: 8,
    location: 'Bengaluru HQ, 4th floor',
    attendees: [103, 104, 105, 107, 108, 110, 113],
  },
];

// --- projects ----------------------------------------------------------------

type Group = 'To Do' | 'In Progress' | 'Review' | 'Done';
type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
type TaskSpec = [
  title: string,
  group: Group,
  priority: Priority,
  assignees: number[],
  due: number | null,
  description?: string,
];

interface ProjectSpec {
  code: string;
  name: string;
  description: string;
  client: number;
  status: 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
  priority: Priority;
  start: number;
  end: number;
  owner: number;
  members: Array<[number, 'MANAGER' | 'MEMBER' | 'VIEWER']>;
  targets: Array<
    [string, number, number, string, 'IN_PROGRESS' | 'AT_RISK' | 'COMPLETED']
  >;
  tasks: TaskSpec[];
  chat: Array<[number, string]>;
}

const PROJECTS: ProjectSpec[] = [
  {
    code: 'NWL-OMS',
    name: 'Order Management Portal',
    description:
      'Web portal for Northwind Logistics to create, track and reconcile shipment orders across 14 depots.',
    client: 0,
    status: 'ACTIVE',
    priority: 'HIGH',
    start: -80,
    end: 60,
    owner: 101,
    members: [
      [102, 'MANAGER'],
      [103, 'MEMBER'],
      [104, 'MEMBER'],
      [105, 'MEMBER'],
      [107, 'MEMBER'],
      [110, 'MEMBER'],
      [112, 'VIEWER'],
    ],
    targets: [
      [
        'Orders processed through the new portal',
        5000,
        3200,
        'orders',
        'IN_PROGRESS',
      ],
      ['Depots live', 14, 9, 'depots', 'IN_PROGRESS'],
    ],
    tasks: [
      [
        'Set up CI/CD pipeline for staging',
        'Done',
        'HIGH',
        [105],
        -60,
        'GitHub Actions with automated deploys to the staging cluster.',
      ],
      ['Design order creation flow', 'Done', 'MEDIUM', [113], -50],
      [
        'Build shipment tracking API',
        'Done',
        'HIGH',
        [103],
        -30,
        'REST endpoints with pagination, filters and webhook callbacks.',
      ],
      ['Depot onboarding screens', 'Review', 'MEDIUM', [107], -2],
      [
        'Bulk order import from CSV',
        'In Progress',
        'HIGH',
        [104],
        5,
        'Validate rows, show a preview and report row-level errors.',
      ],
      [
        'Role-based access for depot managers',
        'In Progress',
        'URGENT',
        [103, 102],
        2,
      ],
      ['Reconciliation report (daily)', 'To Do', 'MEDIUM', [104], 12],
      ['Load testing: 2,000 concurrent users', 'To Do', 'HIGH', [110], 18],
      [
        'Fix duplicate order IDs on retry',
        'In Progress',
        'URGENT',
        [103],
        -3,
        'Idempotency keys are not honoured on the second attempt.',
      ],
      ['Write user guide for depot staff', 'To Do', 'LOW', [107], 25],
    ],
    chat: [
      [
        101,
        'Morning team! Depot 7 and 8 go live this Friday. Please keep the board updated.',
      ],
      [
        103,
        'Duplicate order fix is in review. It was the retry path missing the idempotency key.',
      ],
      [
        102,
        'Thanks Rahul. Nisha, can QA pick it up today so we can ship tomorrow?',
      ],
      [110, 'On it. Regression suite is running now.'],
      [105, 'Staging is healthy after the last deploy, memory is flat.'],
    ],
  },
  {
    code: 'ZHS-APP',
    name: 'Patient Appointment App',
    description:
      'Mobile app for Zenith Healthcare: book appointments, view reports and get reminders.',
    client: 1,
    status: 'ACTIVE',
    priority: 'URGENT',
    start: -65,
    end: 35,
    owner: 106,
    members: [
      [107, 'MEMBER'],
      [108, 'MEMBER'],
      [113, 'MEMBER'],
      [110, 'MEMBER'],
      [101, 'VIEWER'],
    ],
    targets: [['Beta users onboarded', 200, 140, 'users', 'AT_RISK']],
    tasks: [
      ['Appointment booking screens', 'Done', 'HIGH', [107], -25],
      ['Push notification reminders', 'Done', 'MEDIUM', [108], -15],
      ['Lab report viewer (PDF)', 'Review', 'HIGH', [108], 1],
      [
        'Doctor availability calendar',
        'In Progress',
        'URGENT',
        [107, 106],
        3,
        'Needs to handle overlapping shifts across clinics.',
      ],
      [
        'Accessibility pass (large text, screen reader)',
        'In Progress',
        'MEDIUM',
        [113],
        8,
      ],
      ['Payment gateway integration', 'To Do', 'HIGH', [108], 14],
      ['App store submission checklist', 'To Do', 'MEDIUM', [106], 20],
      [
        'Crash on Android 11 when uploading reports',
        'In Progress',
        'URGENT',
        [107],
        -1,
      ],
    ],
    chat: [
      [
        106,
        'Zenith wants the beta with 200 users by month end. We are at 140 so we need to speed up.',
      ],
      [107, 'Calendar work is the blocker. I will pair with Imran tomorrow.'],
      [108, 'Report viewer is ready for review, link in the task.'],
      [
        113,
        'Updated the booking screens with the new colour contrast, please check the build.',
      ],
    ],
  },
  {
    code: 'BOR-ECOM',
    name: 'Storefront Redesign',
    description:
      "New look and checkout flow for BlueOrbit Retail's online store, focused on mobile conversion.",
    client: 2,
    status: 'PLANNING',
    priority: 'MEDIUM',
    start: -10,
    end: 90,
    owner: 112,
    members: [
      [113, 'MEMBER'],
      [114, 'MEMBER'],
      [107, 'MEMBER'],
      [117, 'VIEWER'],
    ],
    targets: [['Checkout conversion uplift', 15, 0, '%', 'IN_PROGRESS']],
    tasks: [
      ['Stakeholder interviews', 'Done', 'MEDIUM', [112], -8],
      ['Competitor and analytics review', 'In Progress', 'MEDIUM', [114], 4],
      ['Wireframes: home and product pages', 'In Progress', 'HIGH', [113], 7],
      ['Design system tokens', 'To Do', 'MEDIUM', [113, 114], 15],
      ['Checkout flow prototype', 'To Do', 'HIGH', [114], 22],
      ['Usability test plan', 'To Do', 'LOW', [112], 28],
    ],
    chat: [
      [112, 'Kickoff done. Next up are wireframes for home and product pages.'],
      [
        114,
        'Analytics shows 68% of traffic is mobile. We should design mobile-first.',
      ],
    ],
  },
  {
    code: 'SET-LMS',
    name: 'Learning Platform v2',
    description:
      "Rebuild of Sundaram EduTech's learning platform with live classes, quizzes and progress dashboards.",
    client: 3,
    status: 'ACTIVE',
    priority: 'MEDIUM',
    start: -100,
    end: 45,
    owner: 101,
    members: [
      [103, 'MEMBER'],
      [104, 'MEMBER'],
      [108, 'MEMBER'],
      [109, 'MANAGER'],
      [110, 'MEMBER'],
    ],
    targets: [['Courses migrated to v2', 120, 96, 'courses', 'IN_PROGRESS']],
    tasks: [
      ['Course content migration scripts', 'Done', 'HIGH', [104], -40],
      ['Quiz engine', 'Done', 'HIGH', [103], -22],
      ['Live class video integration', 'Review', 'URGENT', [108], 0],
      ['Student progress dashboard', 'In Progress', 'MEDIUM', [104], 9],
      ['Teacher gradebook export', 'In Progress', 'LOW', [103], 13],
      ['Parent notifications', 'To Do', 'MEDIUM', [108], 19],
      [
        'Performance tuning for 5,000 learners',
        'To Do',
        'HIGH',
        [110, 109],
        24,
      ],
      ['UAT with pilot schools', 'To Do', 'HIGH', [109], 30],
    ],
    chat: [
      [
        101,
        'Great progress on migration: 96 of 120 courses are over. Let us finish by the 25th.',
      ],
      [104, 'Remaining courses have embedded videos that need re-encoding.'],
      [
        109,
        'I will start UAT scripts so we can begin as soon as the video work lands.',
      ],
    ],
  },
  {
    code: 'KMW-ERP',
    name: 'ERP Integration',
    description:
      "Connect Kaveri Manufacturing's shop-floor systems to their ERP. Paused while the client finalises vendor selection.",
    client: 4,
    status: 'ON_HOLD',
    priority: 'LOW',
    start: -120,
    end: 120,
    owner: 102,
    members: [
      [105, 'MEMBER'],
      [103, 'MEMBER'],
    ],
    targets: [['Machines connected', 40, 12, 'machines', 'AT_RISK']],
    tasks: [
      ['Discovery: list of source systems', 'Done', 'MEDIUM', [102], -100],
      ['Data mapping workbook', 'Done', 'MEDIUM', [103], -85],
      ['Prototype connector for CNC line', 'Review', 'MEDIUM', [105], -30],
      ['Security review of plant network access', 'To Do', 'HIGH', [105], null],
      ['Production connector rollout', 'To Do', 'MEDIUM', [103, 105], null],
    ],
    chat: [
      [
        102,
        'Client has put the project on hold until their ERP vendor is confirmed. We will resume in January.',
      ],
    ],
  },
  {
    code: 'AFS-DASH',
    name: 'Risk Analytics Dashboard',
    description:
      'Executive dashboards for Aurora Finserv covering credit risk, delinquency and portfolio trends. Delivered and live.',
    client: 5,
    status: 'COMPLETED',
    priority: 'HIGH',
    start: -200,
    end: -30,
    owner: 101,
    members: [
      [104, 'MEMBER'],
      [108, 'MEMBER'],
      [110, 'MEMBER'],
      [121, 'VIEWER'],
    ],
    targets: [['Dashboards delivered', 12, 12, 'dashboards', 'COMPLETED']],
    tasks: [
      ['Data pipeline setup', 'Done', 'HIGH', [104], -150],
      ['Portfolio overview dashboard', 'Done', 'HIGH', [108], -110],
      ['Delinquency drill-down', 'Done', 'MEDIUM', [108], -85],
      ['Access control and audit trail', 'Done', 'HIGH', [104], -70],
      ['User acceptance and sign-off', 'Done', 'MEDIUM', [110], -35],
      ['Handover documentation', 'Done', 'LOW', [104], -30],
    ],
    chat: [
      [101, 'Signed off by Aurora today. Thanks everyone, great delivery!'],
      [110, 'Handover doc is published in the shared drive.'],
    ],
  },
];

// --- clients, invoices, payments --------------------------------------------

const CLIENTS = [
  {
    name: 'Northwind Logistics Pvt Ltd',
    person: 'Anil Deshmukh',
    role: 'Head of Technology',
    email: 'anil.deshmukh@northwindlogistics.example',
    phone: '+91 98450 11122',
    web: 'https://northwindlogistics.example',
    gstin: '27AAECN4821K1Z6',
    industry: 'Logistics',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Plot 14, MIDC Andheri East',
    pin: '400093',
  },
  {
    name: 'Zenith Healthcare Solutions',
    person: 'Dr. Priyanka Rao',
    role: 'Director, Digital',
    email: 'priyanka.rao@zenithhealth.example',
    phone: '+91 99001 22334',
    web: 'https://zenithhealth.example',
    gstin: '29AABCZ7312L1ZK',
    industry: 'Healthcare',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '88, Residency Road',
    pin: '560025',
  },
  {
    name: 'BlueOrbit Retail Pvt Ltd',
    person: 'Mohit Arora',
    role: 'VP, E-Commerce',
    email: 'mohit.arora@blueorbit.example',
    phone: '+91 98110 33445',
    web: 'https://blueorbit.example',
    gstin: '07AAGCB9028M1ZD',
    industry: 'Retail',
    city: 'New Delhi',
    state: 'Delhi',
    address: '3rd Floor, Nehru Place',
    pin: '110019',
  },
  {
    name: 'Sundaram EduTech',
    person: 'Lakshmi Narayanan',
    role: 'Chief Academic Officer',
    email: 'lakshmi.n@sundaramedutech.example',
    phone: '+91 94440 55667',
    web: 'https://sundaramedutech.example',
    gstin: '33AAICS5530P1Z2',
    industry: 'Education',
    city: 'Chennai',
    state: 'Tamil Nadu',
    address: '21, Anna Salai',
    pin: '600002',
  },
  {
    name: 'Kaveri Manufacturing Works',
    person: 'Ramesh Gowda',
    role: 'Plant Head',
    email: 'ramesh.gowda@kaverimfg.example',
    phone: '+91 98860 77889',
    web: 'https://kaverimfg.example',
    gstin: '29AACCK2143Q1ZV',
    industry: 'Manufacturing',
    city: 'Mysuru',
    state: 'Karnataka',
    address: 'Industrial Area, Hebbal 2nd Stage',
    pin: '570016',
  },
  {
    name: 'Aurora Finserv Ltd',
    person: 'Neha Bansal',
    role: 'Chief Risk Officer',
    email: 'neha.bansal@aurorafinserv.example',
    phone: '+91 98200 99001',
    web: 'https://aurorafinserv.example',
    gstin: '27AABCA6670R1ZH',
    industry: 'Finance',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Bandra Kurla Complex, Tower B',
    pin: '400051',
  },
];

interface InvoiceSpec {
  client: number;
  project: number;
  /** Invoice date as days from today. */
  from: number;
  dueDays: number;
  items: Array<[string, number]>;
  status:
    'DRAFT' | 'SENT' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  /** Amount received, for paid and partly paid invoices. */
  paid?: number;
  /** When the payment arrived, as days from today. */
  paidOn?: number;
  method?: 'BANK_TRANSFER' | 'UPI' | 'CHEQUE';
}
const INVOICES: InvoiceSpec[] = [
  {
    client: 5,
    project: 5,
    from: -100,
    dueDays: 30,
    items: [
      ['Dashboard development', 540000],
      ['Data pipeline setup', 210000],
    ],
    status: 'PAID',
    paidOn: -85,
    method: 'BANK_TRANSFER',
  },
  {
    client: 3,
    project: 3,
    from: -90,
    dueDays: 30,
    items: [['LMS platform build: phase 1', 720000]],
    status: 'PAID',
    paidOn: -70,
    method: 'CHEQUE',
  },
  {
    client: 4,
    project: 4,
    from: -80,
    dueDays: 30,
    items: [['ERP integration study', 260000]],
    status: 'OVERDUE',
  },
  {
    client: 0,
    project: 0,
    from: -75,
    dueDays: 30,
    items: [
      ['Discovery and requirements workshop', 150000],
      ['UX design sprint', 220000],
    ],
    status: 'PAID',
    paidOn: -60,
    method: 'BANK_TRANSFER',
  },
  {
    client: 5,
    project: 5,
    from: -65,
    dueDays: 30,
    items: [['Risk model visualisations', 320000]],
    status: 'PAID',
    paidOn: -50,
    method: 'UPI',
  },
  {
    client: 1,
    project: 1,
    from: -60,
    dueDays: 15,
    items: [['Mobile app development: phase 1', 650000]],
    status: 'PARTIALLY_PAID',
    paid: 400000,
    paidOn: -40,
    method: 'BANK_TRANSFER',
  },
  {
    client: 4,
    project: 4,
    from: -50,
    dueDays: 30,
    items: [['Data migration scripts', 175000]],
    status: 'CANCELLED',
  },
  {
    client: 0,
    project: 0,
    from: -45,
    dueDays: 30,
    items: [['Backend development: milestone 1', 480000]],
    status: 'PAID',
    paidOn: -20,
    method: 'BANK_TRANSFER',
  },
  {
    client: 3,
    project: 3,
    from: -35,
    dueDays: 30,
    items: [['LMS platform build: phase 2', 540000]],
    status: 'PARTIALLY_PAID',
    paid: 300000,
    paidOn: -10,
    method: 'UPI',
  },
  {
    client: 2,
    project: 2,
    from: -30,
    dueDays: 30,
    items: [['UI/UX redesign: wireframes', 180000]],
    status: 'SENT',
  },
  {
    client: 1,
    project: 1,
    from: -20,
    dueDays: 15,
    items: [
      ['Mobile app development: phase 2', 350000],
      ['QA and device testing', 90000],
    ],
    status: 'OVERDUE',
  },
  {
    client: 0,
    project: 0,
    from: -15,
    dueDays: 30,
    items: [['Backend development: milestone 2', 480000]],
    status: 'SENT',
  },
  {
    client: 5,
    project: 5,
    from: -12,
    dueDays: 15,
    items: [['Maintenance retainer, October', 60000]],
    status: 'SENT',
  },
  {
    client: 2,
    project: 2,
    from: -5,
    dueDays: 30,
    items: [['Brand style guide', 85000]],
    status: 'DRAFT',
  },
];

// --- assets ------------------------------------------------------------------

const LOCATIONS = [
  {
    name: 'Bengaluru HQ: 4th Floor',
    address: 'Embassy Tech Square, Outer Ring Road, Bengaluru 560103',
  },
  { name: 'Pune Delivery Center', address: 'Hinjewadi Phase 2, Pune 411057' },
  {
    name: 'Chennai Branch Office',
    address: 'Guindy Industrial Estate, Chennai 600032',
  },
];
const VENDORS = [
  {
    name: 'Dell Technologies India',
    email: 'enterprise@dell-india.example',
    phone: '+91 80 4040 1000',
  },
  {
    name: 'iStore Apple Authorised Reseller',
    email: 'business@istore.example',
    phone: '+91 80 4141 2000',
  },
  {
    name: 'Lenovo India',
    email: 'corporate@lenovo-india.example',
    phone: '+91 80 4242 3000',
  },
  {
    name: 'Croma Business Solutions',
    email: 'b2b@croma.example',
    phone: '+91 22 4343 4000',
  },
];

type AssetStatus = 'IN_STOCK' | 'ASSIGNED' | 'UNDER_MAINTENANCE' | 'RETIRED';
type Condition = 'NEW' | 'GOOD' | 'FAIR' | 'POOR' | 'DAMAGED';
interface AssetSpec {
  cat: string;
  name: string;
  brand: string;
  model: string;
  cost: number;
  status: AssetStatus;
  condition: Condition;
  to?: number;
  loc: number;
  vendor: number;
  /** Purchased this many days ago. */
  age: number;
  warrantyYears: number;
}
const A = (
  cat: string,
  name: string,
  brand: string,
  model: string,
  cost: number,
  status: AssetStatus,
  condition: Condition,
  to: number | undefined,
  loc: number,
  vendor: number,
  age: number,
  warrantyYears = 3,
): AssetSpec => ({
  cat,
  name,
  brand,
  model,
  cost,
  status,
  condition,
  to,
  loc,
  vendor,
  age,
  warrantyYears,
});
const ASSETS: AssetSpec[] = [
  A(
    'LAP',
    'Dell Latitude 5440',
    'Dell',
    'Latitude 5440',
    94500,
    'ASSIGNED',
    'GOOD',
    103,
    0,
    0,
    420,
  ),
  A(
    'LAP',
    'Dell Latitude 5440',
    'Dell',
    'Latitude 5440',
    94500,
    'ASSIGNED',
    'GOOD',
    104,
    1,
    0,
    400,
  ),
  A(
    'LAP',
    'Lenovo ThinkPad T14',
    'Lenovo',
    'ThinkPad T14 Gen 4',
    102000,
    'ASSIGNED',
    'GOOD',
    105,
    0,
    2,
    330,
  ),
  A(
    'LAP',
    'MacBook Pro 14"',
    'Apple',
    'MacBook Pro M3 Pro',
    219900,
    'ASSIGNED',
    'NEW',
    112,
    0,
    1,
    120,
  ),
  A(
    'LAP',
    'MacBook Pro 14"',
    'Apple',
    'MacBook Pro M3',
    189900,
    'ASSIGNED',
    'GOOD',
    113,
    0,
    1,
    260,
  ),
  A(
    'LAP',
    'MacBook Air 13"',
    'Apple',
    'MacBook Air M2',
    114900,
    'ASSIGNED',
    'GOOD',
    114,
    1,
    1,
    300,
  ),
  A(
    'LAP',
    'Dell Latitude 5440',
    'Dell',
    'Latitude 5440',
    94500,
    'ASSIGNED',
    'GOOD',
    107,
    0,
    0,
    390,
  ),
  A(
    'LAP',
    'Lenovo ThinkPad T14',
    'Lenovo',
    'ThinkPad T14 Gen 3',
    98000,
    'ASSIGNED',
    'FAIR',
    108,
    1,
    2,
    700,
  ),
  A(
    'LAP',
    'Dell Latitude 3440',
    'Dell',
    'Latitude 3440',
    72000,
    'ASSIGNED',
    'GOOD',
    122,
    0,
    0,
    500,
  ),
  A(
    'LAP',
    'HP EliteBook 840',
    'HP',
    'EliteBook 840 G9',
    108000,
    'ASSIGNED',
    'GOOD',
    118,
    0,
    3,
    450,
  ),
  A(
    'LAP',
    'Lenovo ThinkPad E14',
    'Lenovo',
    'ThinkPad E14',
    68000,
    'UNDER_MAINTENANCE',
    'POOR',
    110,
    0,
    2,
    800,
  ),
  A(
    'LAP',
    'Dell Latitude 5440',
    'Dell',
    'Latitude 5440',
    94500,
    'IN_STOCK',
    'NEW',
    undefined,
    0,
    0,
    25,
  ),
  A(
    'LAP',
    'Dell Latitude 5440',
    'Dell',
    'Latitude 5440',
    94500,
    'IN_STOCK',
    'NEW',
    undefined,
    1,
    0,
    25,
  ),
  A(
    'LAP',
    'Dell Latitude E5470',
    'Dell',
    'Latitude E5470',
    61000,
    'RETIRED',
    'DAMAGED',
    undefined,
    0,
    0,
    1700,
    3,
  ),
  A(
    'MON',
    'Dell P2422H 24" Monitor',
    'Dell',
    'P2422H',
    16500,
    'ASSIGNED',
    'GOOD',
    103,
    0,
    0,
    380,
    3,
  ),
  A(
    'MON',
    'Dell P2422H 24" Monitor',
    'Dell',
    'P2422H',
    16500,
    'ASSIGNED',
    'GOOD',
    104,
    1,
    0,
    380,
    3,
  ),
  A(
    'MON',
    'LG UltraFine 27" 4K',
    'LG',
    '27UN850',
    38900,
    'ASSIGNED',
    'GOOD',
    113,
    0,
    3,
    250,
    3,
  ),
  A(
    'MON',
    'LG UltraFine 27" 4K',
    'LG',
    '27UN850',
    38900,
    'ASSIGNED',
    'GOOD',
    112,
    0,
    3,
    250,
    3,
  ),
  A(
    'MON',
    'Dell P2422H 24" Monitor',
    'Dell',
    'P2422H',
    16500,
    'UNDER_MAINTENANCE',
    'FAIR',
    107,
    0,
    0,
    500,
    3,
  ),
  A(
    'MON',
    'Dell P2422H 24" Monitor',
    'Dell',
    'P2422H',
    16500,
    'IN_STOCK',
    'NEW',
    undefined,
    0,
    0,
    60,
    3,
  ),
  A(
    'PHN',
    'iPhone 14',
    'Apple',
    'iPhone 14 128GB',
    69900,
    'ASSIGNED',
    'GOOD',
    117,
    0,
    1,
    350,
    1,
  ),
  A(
    'PHN',
    'Samsung Galaxy S23',
    'Samsung',
    'Galaxy S23',
    64999,
    'ASSIGNED',
    'GOOD',
    120,
    0,
    3,
    310,
    1,
  ),
  A(
    'PHN',
    'Redmi Note 12 (test device)',
    'Xiaomi',
    'Redmi Note 12',
    15999,
    'IN_STOCK',
    'GOOD',
    undefined,
    0,
    3,
    280,
    1,
  ),
  A(
    'KBD',
    'Logitech MX Keys',
    'Logitech',
    'MX Keys',
    10995,
    'ASSIGNED',
    'GOOD',
    113,
    0,
    3,
    240,
    1,
  ),
  A(
    'MSE',
    'Logitech MX Master 3S',
    'Logitech',
    'MX Master 3S',
    9995,
    'ASSIGNED',
    'GOOD',
    113,
    0,
    3,
    240,
    1,
  ),
  A(
    'PRN',
    'HP LaserJet Pro M404dn',
    'HP',
    'M404dn',
    24500,
    'ASSIGNED',
    'GOOD',
    121,
    0,
    3,
    900,
    2,
  ),
  A(
    'CHR',
    'Ergonomic Chair (Mesh)',
    'Featherlite',
    'Ergo Pro',
    11800,
    'ASSIGNED',
    'GOOD',
    102,
    0,
    3,
    600,
    5,
  ),
  A(
    'CHR',
    'Ergonomic Chair (Mesh)',
    'Featherlite',
    'Ergo Pro',
    11800,
    'IN_STOCK',
    'NEW',
    undefined,
    1,
    3,
    90,
    5,
  ),
  A(
    'TBL',
    'Height-Adjustable Desk',
    'Ikea',
    'Bekant',
    24990,
    'ASSIGNED',
    'GOOD',
    106,
    0,
    3,
    520,
    5,
  ),
  A(
    'CAB',
    'Steel Filing Cabinet',
    'Godrej',
    'Interio 4-drawer',
    14500,
    'ASSIGNED',
    'GOOD',
    115,
    0,
    3,
    1100,
    5,
  ),
  A(
    'LAP',
    'Dell Latitude 3440',
    'Dell',
    'Latitude 3440',
    72000,
    'ASSIGNED',
    'GOOD',
    127,
    1,
    0,
    480,
  ),
];

interface MaintenanceSpec {
  asset: number;
  by: number;
  issue: string;
  status: 'REPORTED' | 'IN_PROGRESS' | 'RESOLVED';
  vendor?: number;
  cost?: number;
  ago: number;
  notes?: string;
}
const MAINTENANCE: MaintenanceSpec[] = [
  {
    asset: 10,
    by: 110,
    issue: 'Laptop battery drains within an hour and the fan is noisy.',
    status: 'IN_PROGRESS',
    vendor: 2,
    ago: 6,
  },
  {
    asset: 18,
    by: 107,
    issue: 'Monitor shows vertical lines after the power cycle.',
    status: 'REPORTED',
    ago: 2,
  },
  {
    asset: 7,
    by: 108,
    issue: 'Trackpad clicks register twice.',
    status: 'RESOLVED',
    vendor: 2,
    cost: 4500,
    ago: 45,
    notes: 'Trackpad assembly replaced under service contract.',
  },
];

interface AssetRequestSpec {
  who: number;
  type: 'NEW_ASSET' | 'REPORT_ISSUE' | 'REPLACEMENT' | 'RETURN';
  asset?: number;
  cat?: string;
  reason: string;
  urgency: Priority;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  ago: number;
  comment?: string;
}
const ASSET_REQUESTS: AssetRequestSpec[] = [
  {
    who: 111,
    type: 'NEW_ASSET',
    cat: 'LAP',
    reason:
      'New joiner (QA intern): needs a laptop to start test automation work.',
    urgency: 'HIGH',
    status: 'PENDING',
    ago: 1,
  },
  {
    who: 113,
    type: 'REPLACEMENT',
    asset: 23,
    reason: 'Keyboard keys are sticking after a coffee spill.',
    urgency: 'LOW',
    status: 'PENDING',
    ago: 3,
  },
  {
    who: 103,
    type: 'REPORT_ISSUE',
    asset: 0,
    reason: 'Laptop restarts randomly during Docker builds.',
    urgency: 'MEDIUM',
    status: 'PENDING',
    ago: 2,
  },
  {
    who: 127,
    type: 'RETURN',
    asset: 30,
    reason: 'Returning company equipment ahead of notice-period end.',
    urgency: 'MEDIUM',
    status: 'PENDING',
    ago: 4,
  },
  {
    who: 114,
    type: 'NEW_ASSET',
    cat: 'MON',
    reason: 'Second monitor for design work on the storefront project.',
    urgency: 'MEDIUM',
    status: 'APPROVED',
    ago: 12,
    comment: 'Approved. Collect it from the Bengaluru stock room.',
  },
  {
    who: 119,
    type: 'NEW_ASSET',
    cat: 'PHN',
    reason: 'Replace personal phone used for client calls.',
    urgency: 'LOW',
    status: 'REJECTED',
    ago: 20,
    comment: 'Phones are limited to account managers this quarter.',
  },
];

// --- people's chat, notes, flags --------------------------------------------

const COMPANY_CHAT: Array<[number, string, number]> = [
  [
    115,
    'Reminder: the Diwali celebration is on the 3rd of next month. Please RSVP on the Events page.',
    70,
  ],
  [
    101,
    'Release v2.4 went live this morning. Thanks to everyone who stayed late on Thursday!',
    66,
  ],
  [
    117,
    'We closed two new accounts this week, welcome Zenith and BlueOrbit to the family.',
    60,
  ],
  [
    121,
    "Finance: please submit reimbursement claims before the 25th to be included in this month's payroll.",
    52,
  ],
  [
    124,
    'Facilities: the 4th floor AC maintenance is scheduled for Saturday morning, so no weekend work in that wing.',
    46,
  ],
  [
    102,
    'Tech talk on Postgres scaling is on Thursday at 3:30 pm. Bring your slow queries!',
    40,
  ],
  [
    112,
    'Design critique this Friday at 5 pm. We will review the storefront redesign.',
    34,
  ],
  [
    118,
    'Does anyone have the latest product one-pager? Client meeting at noon.',
    28,
  ],
  [113, 'Uploaded to the shared drive under Sales/Collateral, Aditi.', 27],
  [118, 'Perfect, thanks Rohit!', 26],
  [
    116,
    'Hi everyone, I just joined HR. Looking forward to working with you all.',
    20,
  ],
  [107, 'Welcome Farhan! Lunch is at 1 pm if you want to join us.', 18],
  [
    109,
    'Heads up: staging will be down 6 to 7 pm today for a database upgrade.',
    10,
  ],
  [
    101,
    'Congratulations to the Learning Platform team on migrating 96 courses!',
    4,
  ],
];

const OFFSETS_SESSION_PAGES: Array<[string, string]> = [
  ['/dashboard', 'Dashboard'],
  ['/attendance', 'Attendance'],
  ['/leave', 'Leave'],
  ['/projects', 'Projects'],
  ['/chat', 'Chat'],
  ['/my-team', 'My Team'],
  ['/policies', 'Policies'],
  ['/calendar', 'Holidays & Events'],
];

// --- main --------------------------------------------------------------------

async function main() {
  if (!process.argv.includes('--yes')) {
    const host = (process.env.DATABASE_URL ?? '')
      .replace(/^.*@/, '')
      .replace(/\/.*$/, '');
    log(
      `This adds demo data (employees, attendance, projects, invoices, assets...) to: ${host || '(DATABASE_URL not set)'}`,
    );
    log(
      'It only adds rows and skips anything already there, but it cannot be undone automatically.',
    );
    log('Re-run with --yes to continue.');
    process.exit(1);
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to add demo data with NODE_ENV=production.');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    await seed(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

async function seed(prisma: PrismaClient) {
  const now = new Date();
  log(`Today (${TIMEZONE}): ${TODAY}`);

  // ---- lookups ----------------------------------------------------------------
  const admin = await prisma.user.findUnique({
    where: { email: 'admin@company.com' },
  });
  if (!admin)
    throw new Error(
      'Expected the Super Admin user admin@company.com to exist.',
    );
  const adminId = admin.id;
  const hrUser = await prisma.user.findUnique({
    where: { email: 'hr.user@company.com' },
  });
  const pmUser = await prisma.user.findUnique({
    where: { email: 'pm.user@company.com' },
  });

  const roles = new Map(
    (await prisma.role.findMany()).map((r) => [r.name, r.id]),
  );
  for (const name of ['Employee', 'Team Leader', 'Project Manager', 'HR'])
    if (!roles.has(name)) throw new Error(`Role "${name}" is missing.`);

  // ---- departments, designations, shifts --------------------------------------
  const deptIds = new Map<string, string>();
  const eng = await prisma.department.findUnique({ where: { code: 'ENG' } });
  if (eng) deptIds.set('ENG', eng.id);
  else {
    const created = await prisma.department.create({
      data: { code: 'ENG', name: 'Engineering' },
    });
    deptIds.set('ENG', created.id);
    added('departments', 1);
  }
  for (const d of DEPARTMENTS) {
    const existing = await prisma.department.findUnique({
      where: { code: d.code },
    });
    if (existing) deptIds.set(d.code, existing.id);
    else {
      const created = await prisma.department.create({ data: d });
      deptIds.set(d.code, created.id);
      added('departments', 1);
    }
  }

  const desigIds = new Map<string, string>();
  const se = await prisma.designation.findUnique({ where: { code: 'SE' } });
  if (se) desigIds.set('SE', se.id);
  else {
    const created = await prisma.designation.create({
      data: { code: 'SE', name: 'Software Engineer' },
    });
    desigIds.set('SE', created.id);
    added('designations', 1);
  }
  for (const [code, name] of DESIGNATIONS) {
    const existing = await prisma.designation.findUnique({ where: { code } });
    if (existing) desigIds.set(code, existing.id);
    else {
      const created = await prisma.designation.create({ data: { code, name } });
      desigIds.set(code, created.id);
      added('designations', 1);
    }
  }

  const shiftIds = new Map<string, string>();
  const gen = await prisma.shift.findUnique({ where: { code: 'GEN' } });
  if (gen) shiftIds.set('GEN', gen.id);
  else {
    const created = await prisma.shift.create({
      data: {
        code: 'GEN',
        name: 'General',
        startTime: timeOnly('09:00'),
        endTime: timeOnly('18:00'),
        breakDurationMinutes: 60,
      },
    });
    shiftIds.set('GEN', created.id);
    added('shifts', 1);
  }
  for (const s of SHIFTS) {
    const existing = await prisma.shift.findUnique({ where: { code: s.code } });
    if (existing) shiftIds.set(s.code, existing.id);
    else {
      const created = await prisma.shift.create({
        data: {
          code: s.code,
          name: s.name,
          startTime: timeOnly(s.start),
          endTime: timeOnly(s.end),
          lateGraceMinutes: s.grace,
          breakDurationMinutes: s.breakMin,
        },
      });
      shiftIds.set(s.code, created.id);
      added('shifts', 1);
    }
  }

  // ---- employees + users -------------------------------------------------------
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const existingEmployees = await prisma.employee.findMany({
    where: { employeeCode: { in: PEOPLE.map((p) => p.code) } },
    select: { id: true, employeeCode: true, userId: true },
  });
  const emp = new Map<string, { id: string; userId: string }>(
    existingEmployees.map((e) => [
      e.employeeCode,
      { id: e.id, userId: e.userId },
    ]),
  );
  const freshPeople = PEOPLE.filter((p) => !emp.has(p.code));
  const newEmployeeCodes = new Set(freshPeople.map((p) => p.code));

  if (freshPeople.length > 0) {
    // A login with no employee behind it (left by an interrupted run) is adopted, not duplicated.
    const strayUsers = new Map(
      (
        await prisma.user.findMany({
          where: { email: { in: freshPeople.map(emailOf) }, employee: null },
          select: { id: true, email: true },
        })
      ).map((u) => [u.email, u.id]),
    );
    for (const p of freshPeople)
      emp.set(p.code, {
        id: randomUUID(),
        userId: strayUsers.get(emailOf(p)) ?? randomUUID(),
      });

    await prisma.user.createMany({
      data: freshPeople.map((p) => ({
        id: emp.get(p.code)!.userId,
        email: emailOf(p),
        passwordHash,
        fullName: `${p.first} ${p.last}`,
        isActive: true,
        isVerified: true,
      })),
      skipDuplicates: true,
    });
    added('users', freshPeople.length);

    // People without a manager first, so every manager row exists before the people reporting to them.
    const ordered = [...freshPeople].sort(
      (a, b) => Number(Boolean(a.mgr)) - Number(Boolean(b.mgr)),
    );
    const existingManagerIds = (code?: string) =>
      code ? emp.get(code)?.id : undefined;
    for (const batch of [
      ordered.filter((p) => !p.mgr),
      ordered.filter((p) => p.mgr),
    ]) {
      await prisma.employee.createMany({
        data: batch.map((p) => ({
          id: emp.get(p.code)!.id,
          userId: emp.get(p.code)!.userId,
          employeeCode: p.code,
          firstName: p.first,
          lastName: p.last,
          displayName: `${p.first} ${p.last}`,
          departmentId: deptIds.get(p.dept),
          designationId: desigIds.get(p.desig),
          shiftId: shiftIds.get(p.shift),
          employmentType: p.type ?? 'FULL_TIME',
          employmentStatus: 'ACTIVE' as const,
          joiningDate: dateOnly(p.joined),
          reportingManagerId: existingManagerIds(p.mgr),
          workLocation:
            p.city === 'Bengaluru'
              ? 'Bengaluru HQ'
              : p.city === 'Pune'
                ? 'Pune Delivery Center'
                : p.city === 'Chennai'
                  ? 'Chennai Branch Office'
                  : `${p.city} (remote)`,
          createdBy: adminId,
          updatedBy: adminId,
        })),
        skipDuplicates: true,
      });
    }
    added('employees', freshPeople.length);

    await prisma.employeePersonalInfo.createMany({
      data: freshPeople.map((p) => {
        const r = rng(`${p.code}:phone`);
        return {
          employeeId: emp.get(p.code)!.id,
          dateOfBirth: dateOnly(p.dob),
          gender: p.gender,
          maritalStatus: r() > 0.5 ? 'Married' : 'Single',
          personalEmail:
            `${p.first}.${p.last}`.toLowerCase().replace(/\s/g, '') +
            '@mail.example',
          phone: `+91 9${Math.floor(r() * 9e8 + 1e8)}`,
          city: p.city,
          state: p.state,
          country: 'India',
          postalCode: String(560000 + Math.floor(r() * 90)),
          addressLine1: `${Math.floor(r() * 180 + 1)}, ${pick(r, ['MG Road', 'Park Street', 'Lake View Road', 'Temple Road', 'Station Road'])}`,
        };
      }),
      skipDuplicates: true,
    });
    added('employee_personal_info', freshPeople.length);

    await prisma.employeeEmergencyContact.createMany({
      data: freshPeople.map((p) => {
        const r = rng(`${p.code}:ec`);
        return {
          employeeId: emp.get(p.code)!.id,
          name: `${pick(r, ['Suresh', 'Lakshmi', 'Ramesh', 'Geeta', 'Mahesh', 'Sunita'])} ${p.last}`,
          relationship: pick(r, ['Father', 'Mother', 'Spouse', 'Sibling']),
          phone: `+91 9${Math.floor(r() * 9e8 + 1e8)}`,
          isPrimary: true,
        };
      }),
    });
    added('employee_emergency_contacts', freshPeople.length);

    await prisma.userRole.createMany({
      data: freshPeople.map((p) => ({
        userId: emp.get(p.code)!.userId,
        roleId: roles.get(p.role)!,
        assignedBy: adminId,
        assignedAt: now,
      })),
      skipDuplicates: true,
    });
    added('user_roles', freshPeople.length);
  } else {
    log('Employees: already present, kept.');
  }

  const empId = (n: number) => emp.get(`DEMO${remap(n)}`)!.id;
  const userId = (n: number) => emp.get(`DEMO${remap(n)}`)!.userId;
  const keptByNumber = new Map(PEOPLE.map((p) => [Number(p.code.slice(4)), p]));
  /** Looks a person up by number; someone who is not in the 20-person directory resolves to their stand-in. */
  const personByNumber = { get: (n: number) => keptByNumber.get(remap(n)) };

  // ---- teams ----------------------------------------------------------------------
  for (const t of TEAMS) {
    const existing = await prisma.team.findUnique({ where: { code: t.code } });
    if (existing) continue;
    const created = await prisma.team.create({
      data: {
        code: t.code,
        name: t.name,
        description: t.description,
        departmentId: deptIds.get(t.dept),
        teamLeaderId: empId(t.leader),
      },
    });
    added('teams', 1);
    await prisma.teamMember.createMany({
      data: uniqueRemapped([t.leader, ...t.members]).map((n) => ({
        teamId: created.id,
        employeeId: empId(n),
        joinedAt: dateOnly(
          personByNumber.get(n)!.joined > '2024-01-01'
            ? personByNumber.get(n)!.joined
            : '2024-01-01',
        ),
      })),
    });
    added('team_members', uniqueRemapped([t.leader, ...t.members]).length);
  }

  // ---- holidays + events -------------------------------------------------------------
  const existingHolidays = await prisma.holiday.findMany({
    select: { name: true, holidayDate: true },
  });
  const holidayKey = (name: string, key: string) => `${name}|${key}`;
  const haveHoliday = new Set(
    existingHolidays.map((h) => holidayKey(h.name, ymd(h.holidayDate))),
  );
  const newHolidays = HOLIDAYS.filter(
    ([name, date]) => !haveHoliday.has(holidayKey(name, date)),
  );
  if (newHolidays.length) {
    await prisma.holiday.createMany({
      data: newHolidays.map(([name, date, type, optional]) => ({
        name,
        holidayDate: dateOnly(date),
        holidayType: type,
        isOptional: optional,
        description: optional
          ? 'Optional holiday: choose up to three in the year.'
          : undefined,
        createdBy: adminId,
      })),
    });
    added('holidays', newHolidays.length);
  }
  const nonWorkingDays = new Set<string>();
  for (const h of await prisma.holiday.findMany({
    where: { isActive: true, isOptional: false },
  }))
    nonWorkingDays.add(ymd(h.holidayDate));

  const existingEvents = new Set(
    (await prisma.event.findMany({ select: { title: true } })).map(
      (e) => e.title,
    ),
  );
  for (const e of EVENTS) {
    if (existingEvents.has(e.title)) continue;
    const day = nextWeekday(addDays(TODAY, e.from));
    const [h, m] = e.start.split(':').map(Number);
    const startAt = at(day, h * 60 + m);
    const created = await prisma.event.create({
      data: {
        title: e.title,
        description: e.description,
        startAt,
        endAt: new Date(startAt.getTime() + e.hours * 3_600_000),
        location: e.location,
        createdBy: adminId,
      },
    });
    await prisma.eventAttendee.createMany({
      data: e.attendees.map((n) => ({
        eventId: created.id,
        employeeId: empId(n),
      })),
      skipDuplicates: true,
    });
    added('events', 1);
    added('event_attendees', e.attendees.length);
  }

  // ---- leave ----------------------------------------------------------------------------
  const leaveTypeIds = new Map<string, string>();
  const cl = await prisma.leaveType.findUnique({ where: { code: 'CL' } });
  if (cl) leaveTypeIds.set('CL', cl.id);
  else {
    const created = await prisma.leaveType.create({
      data: { code: 'CL', name: 'Casual Leave', defaultDaysPerYear: 12 },
    });
    leaveTypeIds.set('CL', created.id);
    added('leave_types', 1);
  }
  for (const t of LEAVE_TYPES) {
    const existing = await prisma.leaveType.findUnique({
      where: { code: t.code },
    });
    if (existing) leaveTypeIds.set(t.code, existing.id);
    else {
      const created = await prisma.leaveType.create({
        data: {
          code: t.code,
          name: t.name,
          description: t.description,
          defaultDaysPerYear: t.days,
          isPaid: t.paid,
        },
      });
      leaveTypeIds.set(t.code, created.id);
      added('leave_types', 1);
    }
  }

  const leaveYear = Number(TODAY.slice(0, 4));
  const demoEmployeeIds = PEOPLE.map((p) => emp.get(p.code)!.id);
  const hasLeave = await prisma.leaveRequest.count({
    where: { employeeId: { in: demoEmployeeIds } },
  });
  /** Dates (per employee) already taken by approved leave, so no attendance is made for them. */
  const onLeave = new Set<string>();
  /** Days taken or pending, per employee and leave type, to keep balances honest. */
  const used = new Map<string, { used: number; pending: number }>();
  const leaveIds: string[] = [];

  if (hasLeave === 0) {
    const requestRows: Prisma.LeaveRequestCreateManyInput[] = [];
    const approvalRows: Prisma.LeaveApprovalCreateManyInput[] = [];
    for (const spec of LEAVES) {
      const person = personByNumber.get(spec.who)!;
      const start = nextWeekday(addDays(TODAY, spec.from));
      const days = spec.half ? 0.5 : spec.days;
      const end = spec.half ? start : weekdaysFrom(start, spec.days);
      const id = randomUUID();
      leaveIds.push(id);
      const approverNumber = person.mgr ? Number(person.mgr.slice(4)) : 115;
      requestRows.push({
        id,
        employeeId: empId(spec.who),
        leaveTypeId: leaveTypeIds.get(spec.type)!,
        startDate: dateOnly(start),
        endDate: dateOnly(end),
        durationDays: days,
        isHalfDay: Boolean(spec.half),
        halfDayType: spec.half,
        reason: spec.reason,
        status: spec.status,
        appliedAt: at(
          addDays(start, -Math.max(2, Math.min(10, spec.days + 2))),
          11 * 60,
        ),
      });
      if (['APPROVED', 'REJECTED', 'SENT_BACK'].includes(spec.status)) {
        approvalRows.push({
          leaveRequestId: id,
          approverId: empId(approverNumber),
          approvalLevel: 1,
          status: spec.status,
          actionedAt: at(addDays(start, -1), 15 * 60),
          comments: spec.note,
        });
      }
      const key = `${spec.who}:${spec.type}`;
      const cur = used.get(key) ?? { used: 0, pending: 0 };
      if (spec.status === 'APPROVED') {
        cur.used += days;
        for (let d = start; d <= end; d = addDays(d, 1))
          if (isWeekday(d)) onLeave.add(`${spec.who}:${d}`);
      }
      if (spec.status === 'PENDING') cur.pending += days;
      used.set(key, cur);
    }
    await prisma.leaveRequest.createMany({ data: requestRows });
    await prisma.leaveApproval.createMany({ data: approvalRows });
    added('leave_requests', requestRows.length);
    added('leave_approvals', approvalRows.length);
  } else {
    log('Leave requests: already present, kept.');
    // Existing approved leave still keeps its days free of attendance.
    const approved = await prisma.leaveRequest.findMany({
      where: { employeeId: { in: demoEmployeeIds }, status: 'APPROVED' },
    });
    const byEmployee = new Map(
      PEOPLE.map((p) => [emp.get(p.code)!.id, Number(p.code.slice(4))]),
    );
    for (const l of approved)
      for (let d = ymd(l.startDate); d <= ymd(l.endDate); d = addDays(d, 1))
        if (isWeekday(d)) onLeave.add(`${byEmployee.get(l.employeeId)}:${d}`);
  }

  // Leave for the second batch of people (128+). Runs only when they are first created, so it never doubles up.
  const secondBatch = new Set(
    freshPeople.map((p) => Number(p.code.slice(4))).filter((n) => n >= 128),
  );
  const extraSpecs = EXTRA_LEAVES.filter((spec) => secondBatch.has(spec.who));
  if (extraSpecs.length > 0) {
    const requestRows: Prisma.LeaveRequestCreateManyInput[] = [];
    const approvalRows: Prisma.LeaveApprovalCreateManyInput[] = [];
    for (const spec of extraSpecs) {
      const person = personByNumber.get(spec.who)!;
      const start = nextWeekday(addDays(TODAY, spec.from));
      const days = spec.half ? 0.5 : spec.days;
      const end = spec.half ? start : weekdaysFrom(start, spec.days);
      const id = randomUUID();
      requestRows.push({
        id,
        employeeId: empId(spec.who),
        leaveTypeId: leaveTypeIds.get(spec.type)!,
        startDate: dateOnly(start),
        endDate: dateOnly(end),
        durationDays: days,
        isHalfDay: Boolean(spec.half),
        halfDayType: spec.half,
        reason: spec.reason,
        status: spec.status,
        appliedAt: at(
          addDays(start, -Math.max(2, Math.min(10, spec.days + 2))),
          11 * 60,
        ),
      });
      if (['APPROVED', 'REJECTED', 'SENT_BACK'].includes(spec.status)) {
        approvalRows.push({
          leaveRequestId: id,
          approverId: empId(person.mgr ? Number(person.mgr.slice(4)) : 115),
          approvalLevel: 1,
          status: spec.status,
          actionedAt: at(addDays(start, -1), 15 * 60),
          comments: spec.note,
        });
      }
      const key = `${spec.who}:${spec.type}`;
      const cur = used.get(key) ?? { used: 0, pending: 0 };
      if (spec.status === 'APPROVED') {
        cur.used += days;
        for (let d = start; d <= end; d = addDays(d, 1))
          if (isWeekday(d)) onLeave.add(`${spec.who}:${d}`);
      }
      if (spec.status === 'PENDING') cur.pending += days;
      used.set(key, cur);
    }
    await prisma.leaveRequest.createMany({ data: requestRows });
    await prisma.leaveApproval.createMany({ data: approvalRows });
    added('leave_requests', requestRows.length);
    added('leave_approvals', approvalRows.length);
  }

  if (freshPeople.length > 0) {
    const balanceRows: Prisma.LeaveBalanceCreateManyInput[] = [];
    for (const p of PEOPLE) {
      if (!newEmployeeCodes.has(p.code)) continue;
      const n = Number(p.code.slice(4));
      for (const [type, alloc] of Object.entries(ALLOCATION)) {
        if (type === 'CO' && n % 3 !== 0) continue;
        const u = used.get(`${n}:${type}`) ?? { used: 0, pending: 0 };
        const carried = type === 'EL' && n % 2 === 0 ? 3 : 0;
        balanceRows.push({
          employeeId: empId(n),
          leaveTypeId: leaveTypeIds.get(type)!,
          year: leaveYear,
          allocatedDays: alloc,
          carriedForwardDays: carried,
          usedDays: u.used,
          pendingDays: u.pending,
          remainingDays: alloc + carried - u.used - u.pending,
        });
      }
    }
    await prisma.leaveBalance.createMany({
      data: balanceRows,
      skipDuplicates: true,
    });
    added('leave_balances', balanceRows.length);
  }

  // Pending requests whose dates have passed would sit in the approvals queue for good. Dates are set relative to the
  // day the data was made, so they go stale daily: move them to the coming days, skipping any clash with the same
  // person's other leave. Re-running this on the morning of a demo keeps the queue believable.
  const activeLeaves = await prisma.leaveRequest.findMany({
    where: {
      employeeId: { in: demoEmployeeIds },
      status: { in: ['PENDING', 'APPROVED'] },
    },
    select: {
      id: true,
      employeeId: true,
      status: true,
      startDate: true,
      endDate: true,
      durationDays: true,
      isHalfDay: true,
    },
  });
  const lapsed = activeLeaves
    .filter((l) => l.status === 'PENDING' && ymd(l.endDate) < TODAY)
    .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  let movedLeave = 0;
  for (const [i, l] of lapsed.entries()) {
    const span = Math.max(1, Math.ceil(Number(l.durationDays)));
    for (let offset = 1 + i; offset < 40 + i; offset += 1) {
      const start = nextWeekday(addDays(TODAY, offset));
      const end = l.isHalfDay ? start : weekdaysFrom(start, span);
      const clash = activeLeaves.some(
        (o) =>
          o.id !== l.id &&
          o.employeeId === l.employeeId &&
          ymd(o.startDate) <= end &&
          ymd(o.endDate) >= start,
      );
      if (clash) continue;
      await prisma.leaveRequest.update({
        where: { id: l.id },
        data: { startDate: dateOnly(start), endDate: dateOnly(end) },
      });
      l.startDate = dateOnly(start);
      l.endDate = dateOnly(end);
      movedLeave += 1;
      break;
    }
  }
  if (movedLeave > 0)
    log(
      `Leave: moved ${movedLeave} lapsed pending request(s) to the coming days.`,
    );

  // ---- attendance, work sessions, breaks ----------------------------------------------------
  const recentWeekdays: string[] = [];
  for (let k = TODAY; recentWeekdays.length < 44; k = addDays(k, -1))
    if (isWeekday(k) && !nonWorkingDays.has(k)) recentWeekdays.push(k);
  recentWeekdays.reverse();
  const rangeStart = recentWeekdays[0];

  const haveAttendance = new Set(
    (
      await prisma.attendance.findMany({
        where: {
          employeeId: { in: demoEmployeeIds },
          attendanceDate: { gte: dateOnly(rangeStart) },
        },
        select: { employeeId: true, attendanceDate: true },
      })
    ).map((a) => `${a.employeeId}:${ymd(a.attendanceDate)}`),
  );

  // Days on which a record is made to look unusual, so the Audit Flags page has real cases.
  const anomalyDays = recentWeekdays.slice(-9);
  type Anomaly =
    | 'MISSING_CHECK_OUT'
    | 'SHORT_WORK_SESSION'
    | 'NO_SESSION'
    | 'CORRECTION'
    | 'MANUAL'
    | 'INVALID';
  const ANOMALIES: Array<{ who: number; day: number; kind: Anomaly }> = [
    { who: 108, day: 2, kind: 'MISSING_CHECK_OUT' },
    { who: 105, day: 4, kind: 'MISSING_CHECK_OUT' },
    { who: 126, day: 7, kind: 'MISSING_CHECK_OUT' },
    { who: 114, day: 1, kind: 'SHORT_WORK_SESSION' },
    { who: 123, day: 3, kind: 'NO_SESSION' },
    { who: 119, day: 5, kind: 'CORRECTION' },
    { who: 120, day: 6, kind: 'MANUAL' },
    { who: 103, day: 0, kind: 'INVALID' },
  ];
  const anomalyAt = new Map(
    ANOMALIES.map((a) => [`${a.who}:${anomalyDays[a.day]}`, a.kind]),
  );

  const attRows: Prisma.AttendanceCreateManyInput[] = [];
  const sessionRows: Prisma.WorkSessionCreateManyInput[] = [];
  const breakRows: Prisma.BreakCreateManyInput[] = [];
  const anomalyAttendance = new Map<
    string,
    { id: string; kind: Anomaly; who: number; day: string }
  >();

  for (const p of PEOPLE) {
    const n = Number(p.code.slice(4));
    const eid = empId(n);
    const sh = SHIFT_MINUTES[p.shift];
    for (const day of recentWeekdays) {
      if (day < p.joined) continue;
      if (onLeave.has(`${n}:${day}`)) continue;
      if (haveAttendance.has(`${eid}:${day}`)) continue;
      const r = rng(`${p.code}:${day}`);
      const lateChance = p.lateProne ? 0.26 : 0.07;
      const roll = r();
      const kind = anomalyAt.get(`${n}:${day}`);
      let status: 'PRESENT' | 'LATE' | 'EARLY_CHECKOUT' | 'ABSENT' =
        roll < 0.03
          ? 'ABSENT'
          : roll < 0.03 + lateChance
            ? 'LATE'
            : roll < 0.03 + lateChance + 0.05
              ? 'EARLY_CHECKOUT'
              : 'PRESENT';
      if (kind) status = 'PRESENT';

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

      let inMin: number;
      let outMin: number;
      if (status === 'LATE') {
        inMin = sh.start + sh.grace + 10 + Math.floor(r() * 45);
        outMin = sh.end + Math.floor(r() * 40);
      } else if (status === 'EARLY_CHECKOUT') {
        inMin = sh.start - Math.floor(r() * 15);
        outMin = sh.end - (35 + Math.floor(r() * 80));
      } else {
        inMin = sh.start - Math.floor(r() * 25);
        outMin = sh.end + Math.floor(r() * 50) - 5;
      }
      if (kind === 'INVALID') outMin = 23 * 60 + 20;
      if (kind === 'SHORT_WORK_SESSION') {
        inMin = sh.start + 5;
        outMin = sh.start + 100;
        status = 'EARLY_CHECKOUT';
      }

      const lateMinutes =
        status === 'LATE' ? Math.max(0, inMin - sh.start - sh.grace) : 0;
      const checkInAt = at(day, inMin);
      let checkOutAt: Date | null = at(day, outMin);
      const isToday = day === TODAY;
      if (isToday && checkInAt > now) continue;
      if (isToday && checkOutAt > now) checkOutAt = null;

      const source = r() < 0.12 ? 'MOBILE' : 'WEB';
      const row: Prisma.AttendanceCreateManyInput = {
        id: attendanceId,
        employeeId: eid,
        attendanceDate: dateOnly(day),
        checkInAt,
        checkOutAt,
        status,
        lateMinutes,
        source,
      };

      if (kind === 'MISSING_CHECK_OUT') {
        row.checkOutAt = null;
        attRows.push(row);
        anomalyAttendance.set(`${n}:${day}`, {
          id: attendanceId,
          kind,
          who: n,
          day,
        });
        continue;
      }
      if (
        kind === 'NO_SESSION' ||
        kind === 'INVALID' ||
        kind === 'MANUAL' ||
        kind === 'CORRECTION'
      ) {
        // These keep a normal-looking day; the flag explains what is unusual about it.
        if (kind === 'CORRECTION') {
          row.correctionReason =
            'Employee forgot to check out; end time corrected from the door-access log.';
          row.correctedBy = adminId;
          row.correctedAt = at(addDays(day, 1), 10 * 60);
        }
        if (kind === 'MANUAL') row.source = 'WEB';
        anomalyAttendance.set(`${n}:${day}`, {
          id: attendanceId,
          kind,
          who: n,
          day,
        });
        if (kind === 'NO_SESSION') {
          row.totalWorkMinutes = 0;
          attRows.push(row);
          continue;
        }
      }
      if (kind === 'SHORT_WORK_SESSION')
        anomalyAttendance.set(`${n}:${day}`, {
          id: attendanceId,
          kind,
          who: n,
          day,
        });

      // Day layout: morning session, lunch, then the afternoon (split by a tea break most days).
      const segments: Array<[number, number]> = [];
      const breaks: Array<[number, number, string]> = [];
      const out = checkOutAt
        ? outMin
        : Math.min(
            Math.floor((now.getTime() - at(day, 0).getTime()) / 60_000),
            outMin,
          );
      const lunchStart = 12 * 60 + 40 + Math.floor(r() * 40);
      const lunchLen = 30 + Math.floor(r() * 25);
      if (kind === 'SHORT_WORK_SESSION' || out <= lunchStart + 15) {
        segments.push([inMin, out]);
      } else {
        segments.push([inMin, lunchStart]);
        breaks.push([lunchStart, lunchStart + lunchLen, 'Lunch']);
        const teaStart = 16 * 60 + 10 + Math.floor(r() * 25);
        if (out > teaStart + 40 && r() < 0.6) {
          const teaLen = 10 + Math.floor(r() * 6);
          segments.push([lunchStart + lunchLen, teaStart]);
          breaks.push([teaStart, teaStart + teaLen, 'Tea']);
          segments.push([teaStart + teaLen, out]);
        } else {
          segments.push([lunchStart + lunchLen, out]);
        }
      }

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
          source,
          activeEmployeeId: open ? eid : null,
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
      row.totalWorkMinutes = work;
      row.totalBreakMinutes = brk;
      attRows.push(row);
    }
  }

  if (attRows.length) {
    for (const part of chunk(attRows, 300))
      await prisma.attendance.createMany({ data: part, skipDuplicates: true });
    for (const part of chunk(sessionRows, 300))
      await prisma.workSession.createMany({ data: part });
    for (const part of chunk(breakRows, 300))
      await prisma.break.createMany({ data: part });
    added('attendance', attRows.length);
    added('work_sessions', sessionRows.length);
    added('breaks', breakRows.length);
  } else {
    log('Attendance: every day in range already present, nothing added.');
  }

  // ---- audit flags (only when the attendance rows behind them were just created) -----------------
  const haveFlags = await prisma.auditFlag.count({
    where: { employeeId: { in: demoEmployeeIds } },
  });
  if (haveFlags === 0 && anomalyAttendance.size > 0) {
    const reviewer = hrUser?.id ?? adminId;
    const flagSpecs: Array<{
      who: number;
      kind: Anomaly;
      type: Prisma.AuditFlagCreateManyInput['type'];
      priority: 'HIGH' | 'MEDIUM' | 'LOW';
      status: 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'DISMISSED';
      reason: string;
    }> = [
      {
        who: 108,
        kind: 'MISSING_CHECK_OUT',
        type: 'MISSING_CHECK_OUT',
        priority: 'HIGH',
        status: 'OPEN',
        reason: 'Checked in but never checked out.',
      },
      {
        who: 105,
        kind: 'MISSING_CHECK_OUT',
        type: 'MISSING_CHECK_OUT',
        priority: 'HIGH',
        status: 'UNDER_REVIEW',
        reason: 'Checked in but never checked out.',
      },
      {
        who: 126,
        kind: 'MISSING_CHECK_OUT',
        type: 'MISSING_CHECK_OUT',
        priority: 'MEDIUM',
        status: 'RESOLVED',
        reason: 'Checked in but never checked out.',
      },
      {
        who: 114,
        kind: 'SHORT_WORK_SESSION',
        type: 'SHORT_WORK_SESSION',
        priority: 'MEDIUM',
        status: 'OPEN',
        reason: 'Worked only 1 hour 35 minutes on a full working day.',
      },
      {
        who: 123,
        kind: 'NO_SESSION',
        type: 'ATTENDANCE_WITHOUT_SESSION',
        priority: 'MEDIUM',
        status: 'OPEN',
        reason:
          'The employee checked in but recorded no work sessions, so no working time was captured.',
      },
      {
        who: 119,
        kind: 'CORRECTION',
        type: 'ATTENDANCE_CORRECTION',
        priority: 'LOW',
        status: 'RESOLVED',
        reason: 'Attendance was corrected after the day ended.',
      },
      {
        who: 120,
        kind: 'MANUAL',
        type: 'MANUAL_ATTENDANCE_CHANGE',
        priority: 'LOW',
        status: 'DISMISSED',
        reason: 'Attendance was changed manually by HR.',
      },
      {
        who: 103,
        kind: 'INVALID',
        type: 'INVALID_SESSION_DURATION',
        priority: 'HIGH',
        status: 'UNDER_REVIEW',
        reason: 'A work session ran longer than the shift allows.',
      },
    ];
    const flagRows: Prisma.AuditFlagCreateManyInput[] = [];
    const eventRows: Prisma.AuditFlagEventCreateManyInput[] = [];
    for (const spec of flagSpecs) {
      const att = [...anomalyAttendance.values()].find(
        (a) => a.who === spec.who && a.kind === spec.kind,
      );
      if (!att) continue;
      const id = randomUUID();
      const detected = at(addDays(att.day, 1), 8 * 60);
      flagRows.push({
        id,
        type: spec.type,
        priority: spec.priority,
        status: spec.status,
        fingerprint: att.id,
        employeeId: empId(spec.who),
        attendanceId: att.id,
        attendanceDate: dateOnly(att.day),
        reason: spec.reason,
        details: {},
        assignedTo: ['UNDER_REVIEW', 'RESOLVED'].includes(spec.status)
          ? reviewer
          : null,
        detectedAt: detected,
        resolutionType:
          spec.status === 'RESOLVED' ? 'Corrected attendance' : null,
        resolutionNote:
          spec.status === 'RESOLVED'
            ? 'Confirmed with the employee and updated the record.'
            : null,
        resolvedBy: spec.status === 'RESOLVED' ? reviewer : null,
        resolvedAt:
          spec.status === 'RESOLVED' ? at(addDays(att.day, 2), 11 * 60) : null,
        dismissalReason:
          spec.status === 'DISMISSED' ? 'Expected behaviour' : null,
        dismissalNote:
          spec.status === 'DISMISSED'
            ? "HR marked this day on the employee's behalf; no issue."
            : null,
        dismissedBy: spec.status === 'DISMISSED' ? reviewer : null,
        dismissedAt:
          spec.status === 'DISMISSED' ? at(addDays(att.day, 2), 12 * 60) : null,
      });
      eventRows.push({
        flagId: id,
        action: 'DETECTED',
        label: 'Flag detected',
        createdAt: detected,
      });
      if (spec.status !== 'OPEN')
        eventRows.push({
          flagId: id,
          actorId: reviewer,
          action: 'ASSIGNED',
          label: 'Assigned for review',
          createdAt: at(addDays(att.day, 1), 10 * 60),
        });
      if (spec.status === 'RESOLVED')
        eventRows.push({
          flagId: id,
          actorId: reviewer,
          action: 'RESOLVED',
          label: 'Resolved: Corrected attendance',
          createdAt: at(addDays(att.day, 2), 11 * 60),
        });
      if (spec.status === 'DISMISSED')
        eventRows.push({
          flagId: id,
          actorId: reviewer,
          action: 'DISMISSED',
          label: 'Dismissed: Expected behaviour',
          createdAt: at(addDays(att.day, 2), 12 * 60),
        });
    }
    await prisma.auditFlag.createMany({ data: flagRows, skipDuplicates: true });
    await prisma.auditFlagEvent.createMany({ data: eventRows });
    added('audit_flags', flagRows.length);
    added('audit_flag_events', eventRows.length);
  }

  // ---- clients, invoices, payments --------------------------------------------------------------------
  const industryIds = new Map(
    (await prisma.clientIndustry.findMany()).map((i) => [i.name, i.id]),
  );
  const clientIds: string[] = [];
  for (const c of CLIENTS) {
    const existing = await prisma.client.findUnique({
      where: { gstin: c.gstin },
    });
    if (existing) {
      clientIds.push(existing.id);
      continue;
    }
    const created = await prisma.client.create({
      data: {
        name: c.name,
        contactPerson: c.person,
        contactRole: c.role,
        email: c.email,
        phone: c.phone,
        website: c.web,
        gstin: c.gstin,
        industryId: industryIds.get(c.industry),
        billingAddressLine1: c.address,
        billingCity: c.city,
        billingState: c.state,
        billingCountry: 'India',
        billingPostalCode: c.pin,
        createdBy: adminId,
        updatedBy: adminId,
      },
    });
    clientIds.push(created.id);
    added('clients', 1);
  }

  // ---- projects, boards, tasks -------------------------------------------------------------------
  const projectIds: string[] = [];
  let projectMessageCount = 0;
  for (const spec of PROJECTS) {
    const existing = await prisma.project.findUnique({
      where: { projectCode: spec.code },
    });
    if (existing) {
      projectIds.push(existing.id);
      continue;
    }
    const project = await prisma.project.create({
      data: {
        projectCode: spec.code,
        name: spec.name,
        description: spec.description,
        status: spec.status,
        priority: spec.priority,
        startDate: dateOnly(addDays(TODAY, spec.start)),
        endDate: dateOnly(addDays(TODAY, spec.end)),
        ownerId: empId(spec.owner),
        clientId: clientIds[spec.client],
        createdBy: adminId,
        updatedBy: adminId,
      },
    });
    projectIds.push(project.id);
    added('projects', 1);

    const joined = dateOnly(addDays(TODAY, spec.start));
    await prisma.projectMember.createMany({
      data: [
        {
          projectId: project.id,
          employeeId: empId(spec.owner),
          role: 'OWNER' as const,
          joinedAt: joined,
        },
        ...spec.members.map(([n, role]) => ({
          projectId: project.id,
          employeeId: empId(n),
          role,
          joinedAt: joined,
        })),
      ],
      skipDuplicates: true,
    });
    added('project_members', 1 + spec.members.length);

    await prisma.projectTarget.createMany({
      data: spec.targets.map(([title, target, current, unit, status]) => ({
        projectId: project.id,
        title,
        targetValue: target,
        currentValue: current,
        unit,
        status,
        startDate: dateOnly(addDays(TODAY, spec.start)),
        dueDate: dateOnly(addDays(TODAY, spec.end)),
        createdBy: adminId,
      })),
    });
    added('project_targets', spec.targets.length);

    const board = await prisma.board.create({
      data: {
        projectId: project.id,
        name: 'Development',
        boardType: 'KANBAN',
        position: 0,
        createdBy: adminId,
      },
    });
    added('boards', 1);
    const groupNames: Group[] = ['To Do', 'In Progress', 'Review', 'Done'];
    const groupIds = new Map<string, string>();
    for (const [i, name] of groupNames.entries()) {
      const g = await prisma.boardGroup.create({
        data: {
          boardId: board.id,
          name,
          position: i,
          isDone: name === 'Done',
          color: ['#94a3b8', '#3b82f6', '#f59e0b', '#10b981'][i],
        },
      });
      groupIds.set(name, g.id);
    }
    added('board_groups', 4);

    const taskRows: Prisma.TaskCreateManyInput[] = [];
    const assigneeRows: Prisma.TaskAssigneeCreateManyInput[] = [];
    const commentRows: Prisma.TaskCommentCreateManyInput[] = [];
    const positions = new Map<string, number>();
    spec.tasks.forEach(
      ([title, group, priority, assignees, due, description], index) => {
        const id = randomUUID();
        const pos = positions.get(group) ?? 0;
        positions.set(group, pos + 1);
        const dueKey = due === null ? null : addDays(TODAY, due);
        taskRows.push({
          id,
          projectId: project.id,
          boardId: board.id,
          groupId: groupIds.get(group)!,
          title,
          description,
          priority,
          startDate: dueKey ? dateOnly(addDays(dueKey, -10)) : null,
          dueDate: dueKey ? dateOnly(dueKey) : null,
          position: pos,
          completedAt: group === 'Done' && dueKey ? at(dueKey, 17 * 60) : null,
          createdBy: adminId,
        });
        for (const n of uniqueRemapped(assignees))
          assigneeRows.push({
            taskId: id,
            employeeId: empId(n),
            assignedBy: adminId,
          });
        if (index % 2 === 0) {
          const lead = assignees[0];
          commentRows.push({
            taskId: id,
            authorId: empId(spec.owner),
            content:
              group === 'Done'
                ? 'Looks great, thanks for closing this out.'
                : "Can we get an update on this by tomorrow's stand-up?",
          });
          commentRows.push({
            taskId: id,
            authorId: empId(lead),
            content:
              group === 'Done'
                ? 'Thanks! Merged and deployed to staging.'
                : 'Working on it. Will share a status shortly.',
          });
        }
      },
    );
    await prisma.task.createMany({ data: taskRows });
    await prisma.taskAssignee.createMany({
      data: assigneeRows,
      skipDuplicates: true,
    });
    await prisma.taskComment.createMany({ data: commentRows });
    added('tasks', taskRows.length);
    added('task_assignees', assigneeRows.length);
    added('task_comments', commentRows.length);

    // Project chat room, like the one the app creates for every project.
    const channel = await prisma.chatChannel.create({
      data: { type: 'PROJECT', projectId: project.id, name: spec.name },
    });
    added('chat_channels', 1);
    const baseHour = 9 * 60;
    await prisma.chatMessage.createMany({
      data: spec.chat.map(([n, body], i) => ({
        channelId: channel.id,
        authorId: userId(n),
        body,
        createdAt: at(
          addDays(TODAY, -(spec.chat.length - i)),
          baseHour + i * 47,
        ),
      })),
    });
    projectMessageCount += spec.chat.length;
  }
  added('chat_messages', projectMessageCount);

  // ---- invoices + payments -------------------------------------------------------------------------------
  const haveInvoices = await prisma.invoice.count({
    where: { clientId: { in: clientIds } },
  });
  if (haveInvoices === 0) {
    const sorted = [...INVOICES].sort((a, b) => a.from - b.from);
    for (const spec of sorted) {
      const invoiceDate = addDays(TODAY, spec.from);
      const dueDate = addDays(invoiceDate, spec.dueDays);
      const items = spec.items.map(([description, amount], i) => {
        const lineTax = money(amount * 0.18);
        return { description, amount, lineTax, order: i };
      });
      const subtotal = money(items.reduce((s, i) => s + i.amount, 0));
      const taxTotal = money(items.reduce((s, i) => s + i.lineTax, 0));
      const grandTotal = money(subtotal + taxTotal);
      const paidAmount =
        spec.status === 'PAID'
          ? grandTotal
          : spec.status === 'PARTIALLY_PAID'
            ? (spec.paid ?? 0)
            : 0;

      const invoiceNo = await nextNumber(prisma, 'INV', dateOnly(invoiceDate));
      const invoice = await prisma.invoice.create({
        data: {
          invoiceNo,
          clientId: clientIds[spec.client],
          status: spec.status,
          invoiceDate: dateOnly(invoiceDate),
          dueDate: dateOnly(dueDate),
          subtotal,
          taxTotal,
          grandTotal,
          amountPaid: paidAmount,
          notes: 'Thank you for your business.',
          terms: `Payment due within ${spec.dueDays} days of the invoice date. Bank details are on the invoice PDF.`,
          sentAt: spec.status === 'DRAFT' ? null : at(invoiceDate, 11 * 60),
          paidAt:
            spec.status === 'PAID'
              ? at(addDays(TODAY, spec.paidOn ?? spec.from + 20), 12 * 60)
              : null,
          cancelledAt:
            spec.status === 'CANCELLED'
              ? at(addDays(invoiceDate, 5), 10 * 60)
              : null,
          cancellationReason:
            spec.status === 'CANCELLED'
              ? "Scope on hold at the client's request."
              : null,
          createdBy: adminId,
          updatedBy: adminId,
          items: {
            create: items.map((i) => ({
              projectId: projectIds[spec.project],
              description: i.description,
              quantity: 1,
              unitRate: i.amount,
              discount: 0,
              taxRate: 18,
              lineSubtotal: i.amount,
              lineTax: i.lineTax,
              lineTotal: money(i.amount + i.lineTax),
              displayOrder: i.order,
            })),
          },
        },
      });
      added('invoices', 1);
      added('invoice_items', items.length);

      if (paidAmount > 0) {
        const payDay = addDays(TODAY, spec.paidOn ?? spec.from + 20);
        const paymentNo = await nextNumber(prisma, 'PAY', dateOnly(payDay));
        const payment = await prisma.payment.create({
          data: {
            paymentNo,
            clientId: clientIds[spec.client],
            paymentDate: dateOnly(payDay),
            amount: paidAmount,
            method: spec.method ?? 'BANK_TRANSFER',
            status: 'COMPLETED',
            referenceNo:
              spec.method === 'CHEQUE'
                ? `CHQ${100000 + Math.floor(rng(paymentNo)() * 899999)}`
                : `${spec.method === 'UPI' ? 'UPI' : 'NEFT'}${Math.floor(rng(paymentNo)() * 9e9 + 1e9)}`,
            receivedBy: adminId,
          },
        });
        await prisma.paymentAllocation.create({
          data: {
            paymentId: payment.id,
            invoiceId: invoice.id,
            amountApplied: paidAmount,
          },
        });
        added('payments', 1);
        added('payment_allocations', 1);
      }
    }
  }

  // ---- assets ------------------------------------------------------------------------------------------------
  const categories = new Map(
    (await prisma.assetCategory.findMany()).map((c) => [c.code, c]),
  );
  const locationIds: string[] = [];
  for (const l of LOCATIONS) {
    const existing = await prisma.assetLocation.findUnique({
      where: { name: l.name },
    });
    if (existing) locationIds.push(existing.id);
    else {
      const created = await prisma.assetLocation.create({ data: l });
      locationIds.push(created.id);
      added('asset_locations', 1);
    }
  }
  const vendorIds: string[] = [];
  for (const v of VENDORS) {
    const existing = await prisma.assetVendor.findUnique({
      where: { name: v.name },
    });
    if (existing) vendorIds.push(existing.id);
    else {
      const created = await prisma.assetVendor.create({
        data: { name: v.name, contactEmail: v.email, contactPhone: v.phone },
      });
      vendorIds.push(created.id);
      added('asset_vendors', 1);
    }
  }

  const haveAssets = await prisma.asset.count({
    where: { serialNumber: { startsWith: 'DMO-' } },
  });
  const assetIds: string[] = [];
  if (haveAssets === 0) {
    for (const [i, spec] of ASSETS.entries()) {
      const category = categories.get(spec.cat);
      if (!category) throw new Error(`Asset category ${spec.cat} is missing.`);
      const tag = await nextAssetTag(prisma, spec.cat);
      const purchase = addDays(TODAY, -spec.age);
      const asset = await prisma.asset.create({
        data: {
          assetTag: tag,
          name: spec.name,
          categoryId: category.id,
          brand: spec.brand,
          model: spec.model,
          serialNumber: `DMO-${spec.cat}-${String(i + 1).padStart(4, '0')}`,
          status: spec.status,
          condition: spec.condition,
          purchaseDate: dateOnly(purchase),
          purchaseCost: spec.cost,
          purchaseVendorId: vendorIds[spec.vendor],
          warrantyExpiresAt: dateOnly(
            addDays(purchase, spec.warrantyYears * 365),
          ),
          currentLocationId: locationIds[spec.loc],
          createdBy: adminId,
          updatedBy: adminId,
        },
      });
      assetIds.push(asset.id);
      added('assets', 1);
      if (spec.status === 'ASSIGNED' || spec.status === 'UNDER_MAINTENANCE') {
        if (spec.to) {
          await prisma.assetAssignment.create({
            data: {
              assetId: asset.id,
              employeeId: empId(spec.to),
              locationId: locationIds[spec.loc],
              assignedDate: dateOnly(addDays(purchase, 3)),
              assignedBy: adminId,
              notes: 'Issued at onboarding.',
            },
          });
          added('asset_assignments', 1);
        }
      }
    }
    // One asset that was handed back, to show assignment history.
    await prisma.assetAssignment.create({
      data: {
        assetId: assetIds[11],
        employeeId: empId(111),
        locationId: locationIds[0],
        assignedDate: dateOnly(addDays(TODAY, -40)),
        returnedDate: dateOnly(addDays(TODAY, -20)),
        assignedBy: adminId,
        returnedBy: adminId,
        notes: 'Loaner during hardware swap.',
        isActive: false,
      },
    });
    added('asset_assignments', 1);

    for (const m of MAINTENANCE) {
      const reported = at(addDays(TODAY, -m.ago), 11 * 60);
      await prisma.assetMaintenance.create({
        data: {
          assetId: assetIds[m.asset],
          reportedByEmployeeId: empId(m.by),
          issueDescription: m.issue,
          status: m.status,
          vendorId: m.vendor === undefined ? null : vendorIds[m.vendor],
          serviceCost: m.cost,
          reportedAt: reported,
          resolvedAt:
            m.status === 'RESOLVED'
              ? at(addDays(TODAY, -(m.ago - 6)), 15 * 60)
              : null,
          resolutionNotes: m.notes,
          loggedBy: adminId,
          resolvedBy: m.status === 'RESOLVED' ? adminId : null,
        },
      });
      added('asset_maintenance_records', 1);
    }

    for (const r of ASSET_REQUESTS) {
      await prisma.assetRequest.create({
        data: {
          employeeId: empId(r.who),
          requestType: r.type,
          assetId: r.asset === undefined ? null : assetIds[r.asset],
          categoryId: r.cat ? categories.get(r.cat)!.id : null,
          reason: r.reason,
          urgency: r.urgency,
          status: r.status,
          requestedAt: at(addDays(TODAY, -r.ago), 10 * 60),
          reviewedBy: r.status === 'PENDING' ? null : adminId,
          reviewedAt:
            r.status === 'PENDING'
              ? null
              : at(addDays(TODAY, -(r.ago - 1)), 14 * 60),
          reviewComments: r.comment,
        },
      });
      added('asset_requests', 1);
    }
  }

  // ---- company chat -------------------------------------------------------------------------------------------------
  const companyChannel = await prisma.chatChannel.findFirst({
    where: { type: 'COMPANY' },
  });
  if (companyChannel) {
    const demoUserIds = PEOPLE.map((p) => emp.get(p.code)!.userId);
    const haveChat = await prisma.chatMessage.count({
      where: { channelId: companyChannel.id, authorId: { in: demoUserIds } },
    });
    if (haveChat === 0) {
      await prisma.chatMessage.createMany({
        data: COMPANY_CHAT.map(([n, body, hoursAgo]) => ({
          channelId: companyChannel.id,
          authorId: userId(n),
          body,
          createdAt: new Date(now.getTime() - hoursAgo * 3_600_000),
        })),
      });
      added('chat_messages', COMPANY_CHAT.length);
    }
  }

  // ---- onboarding checklists and exits -----------------------------------------------------------------------------------
  const template = await prisma.checklistTemplate.findFirst({
    where: { type: 'ONBOARDING', isActive: true },
    include: { items: { orderBy: { sortOrder: 'asc' } } },
  });
  if (template) {
    for (const [n, done] of [
      [111, 5],
      [116, 3],
    ] as const) {
      const exists = await prisma.employeeChecklist.findUnique({
        where: {
          employeeId_type: { employeeId: empId(n), type: 'ONBOARDING' },
        },
      });
      if (exists) continue;
      const person = personByNumber.get(n)!;
      const checklist = await prisma.employeeChecklist.create({
        data: {
          employeeId: empId(n),
          templateId: template.id,
          type: 'ONBOARDING',
          status: 'IN_PROGRESS',
          startedAt: at(person.joined, 10 * 60),
          items: {
            create: template.items.map((item, i) => ({
              title: item.title,
              description: item.description,
              sortOrder: item.sortOrder,
              kind: item.kind,
              autoCheckKey: item.autoCheckKey,
              assigneeRole: item.assigneeRole,
              isRequired: item.isRequired,
              dueDate:
                item.dueOffsetDays === null
                  ? null
                  : dateOnly(addDays(person.joined, item.dueOffsetDays)),
              status: i < done ? 'DONE' : 'PENDING',
              completedAt:
                i < done
                  ? at(addDays(person.joined, Math.min(i, 3)), 16 * 60)
                  : null,
              completedBy: i < done ? adminId : null,
            })),
          },
        },
      });
      void checklist;
      added('employee_checklists', 1);
      added('employee_checklist_items', template.items.length);
    }
  }

  // Two different people: an employee can only have one open exit.
  const haveExits = await prisma.employeeExit.count({
    where: { employeeId: { in: demoEmployeeIds } },
  });
  if (haveExits === 0) {
    await prisma.employeeExit.create({
      data: {
        employeeId: empId(126),
        type: 'RESIGNATION',
        status: 'SUBMITTED',
        reason: 'Relocating to another city for family reasons.',
        submittedBy: userId(126),
        submittedAt: at(addDays(TODAY, -3), 10 * 60),
        noticeDays: 30,
        requestedLastDay: dateOnly(addDays(TODAY, 27)),
      },
    });
    await prisma.employeeExit.create({
      data: {
        employeeId: empId(125),
        type: 'RESIGNATION',
        status: 'NOTICE_PERIOD',
        reason: 'Accepted an offer closer to home with a larger role.',
        submittedBy: userId(125),
        submittedAt: at(addDays(TODAY, -10), 10 * 60),
        noticeDays: 30,
        requestedLastDay: dateOnly(addDays(TODAY, 20)),
        approvedLastDay: dateOnly(addDays(TODAY, 20)),
        managerApprovedBy: userId(124),
        managerApprovedAt: at(addDays(TODAY, -9), 11 * 60),
        approvedBy: adminId,
        approvedAt: at(addDays(TODAY, -8), 12 * 60),
        decisionNote:
          'Approved. Please complete the knowledge-transfer plan with Deepa.',
      },
    });
    added('employee_exits', 2);
  }

  // ---- notifications, sticky notes ------------------------------------------------------------------------------------------
  const recipients: Array<{ id: string; label: string }> = [
    { id: adminId, label: 'admin' },
  ];
  if (hrUser) recipients.push({ id: hrUser.id, label: 'hr' });
  if (pmUser) recipients.push({ id: pmUser.id, label: 'pm' });
  recipients.push({ id: userId(115), label: 'meenakshi' });
  const haveNotes = await prisma.notification.count({
    where: {
      userId: { in: recipients.map((r) => r.id) },
      type: {
        in: [
          'LEAVE_REQUESTED',
          'ASSET_REQUESTED',
          'AUDIT_FLAG_RAISED',
          'INVOICE_OVERDUE',
        ],
      },
    },
  });
  if (haveNotes === 0) {
    const rows: Prisma.NotificationCreateManyInput[] = [];
    const add = (
      to: string,
      type: string,
      title: string,
      body: string,
      link: string,
      hoursAgo: number,
      unread: boolean,
    ) =>
      rows.push({
        userId: to,
        type,
        title,
        body,
        link,
        createdAt: new Date(now.getTime() - hoursAgo * 3_600_000),
        readAt: unread
          ? null
          : new Date(now.getTime() - (hoursAgo - 1) * 3_600_000),
      });
    for (const r of recipients) {
      add(
        r.id,
        'LEAVE_REQUESTED',
        'New leave request',
        'Pooja Sharma requested sick leave for 2 days from now.',
        '/leave/approvals',
        5,
        true,
      );
      add(
        r.id,
        'LEAVE_REQUESTED',
        'New leave request',
        'Siddharth Kapoor requested 5 days of earned leave.',
        '/leave/approvals',
        26,
        true,
      );
    }
    add(
      adminId,
      'ASSET_REQUESTED',
      'Asset request pending',
      'Lavanya Menon requested a laptop (high urgency).',
      '/assets',
      22,
      true,
    );
    add(
      adminId,
      'AUDIT_FLAG_RAISED',
      'Attendance flag raised',
      'Imran Sheikh checked in but never checked out.',
      '/audit-flags',
      30,
      true,
    );
    add(
      adminId,
      'INVOICE_OVERDUE',
      'Invoice overdue',
      'Kaveri Manufacturing Works has an overdue invoice of ₹3,06,800.',
      '/invoice-billing/invoices',
      50,
      false,
    );
    add(
      adminId,
      'INVOICE_OVERDUE',
      'Invoice overdue',
      'Zenith Healthcare Solutions has an overdue invoice of ₹5,19,200.',
      '/invoice-billing/invoices',
      8,
      true,
    );
    if (hrUser)
      add(
        hrUser.id,
        'AUDIT_FLAG_RAISED',
        'Attendance flag assigned to you',
        'Arjun Reddy: checked in but never checked out.',
        '/audit-flags',
        28,
        true,
      );
    add(
      userId(115),
      'ASSET_REQUESTED',
      'Asset request pending',
      'Ajay Thakur wants to return company equipment.',
      '/assets',
      96,
      false,
    );
    // A few for the people behind the demo logins, so "Notifications" is not empty when you sign in as them.
    add(
      userId(103),
      'TASK_ASSIGNED',
      'Task assigned to you',
      'Fix duplicate order IDs on retry (Order Management Portal).',
      '/projects',
      12,
      true,
    );
    add(
      userId(107),
      'LEAVE_DECIDED',
      'Leave approved',
      'Your earned leave was approved by Karthik Subramanian.',
      '/leave',
      300,
      false,
    );
    add(
      userId(118),
      'LEAVE_DECIDED',
      'Leave approved',
      'Your earned leave was approved by Siddharth Kapoor.',
      '/leave',
      600,
      false,
    );
    await prisma.notification.createMany({ data: rows });
    added('notifications', rows.length);
  }

  const noteOwners: Array<
    [
      string,
      string,
      string,
      'YELLOW' | 'BLUE' | 'GREEN' | 'PURPLE' | 'ORANGE',
      boolean,
    ]
  > = [
    [
      adminId,
      'Review pending leave approvals',
      "Nine requests waiting, including Siddharth's 5-day vacation request.",
      'YELLOW',
      true,
    ],
    [
      adminId,
      'Payroll cut-off: 25th',
      'Attendance and reimbursements must be final by the 24th.',
      'ORANGE',
      true,
    ],
    [
      adminId,
      'Chase overdue invoices',
      'Kaveri (INV overdue 50 days) and Zenith phase 2. Follow up with Finance.',
      'BLUE',
      false,
    ],
    [
      adminId,
      'Demo: show the Teams page',
      'Six teams, leaders and members. Then Team Attendance.',
      'PURPLE',
      false,
    ],
    [
      userId(115),
      'Onboarding this week',
      'Lavanya and Farhan: laptops, accounts, buddy introductions.',
      'GREEN',
      true,
    ],
    [
      userId(115),
      'Exit interviews',
      'Ajay (notice period) and Harini (resignation submitted).',
      'ORANGE',
      false,
    ],
  ];
  const existingNotes = new Set(
    (
      await prisma.stickyNote.findMany({
        select: { userId: true, title: true },
      })
    ).map((s) => `${s.userId}|${s.title}`),
  );
  const newNotes = noteOwners.filter(
    ([u, title]) => !existingNotes.has(`${u}|${title}`),
  );
  if (newNotes.length) {
    await prisma.stickyNote.createMany({
      data: newNotes.map(([u, title, body, color, pinned]) => ({
        userId: u,
        title,
        body,
        color,
        isPinned: pinned,
      })),
    });
    added('sticky_notes', newNotes.length);
  }

  // ---- recent activity (dashboard) ----------------------------------------------------------------------------------------------
  const haveLogs = await prisma.$queryRaw<
    Array<{ n: bigint }>
  >`select count(*)::bigint n from audit_logs where metadata->>'demo' = 'true'`;
  if (Number(haveLogs[0]?.n ?? 0) === 0) {
    const reviewer = hrUser?.id ?? adminId;
    const logRows: Prisma.AuditLogCreateManyInput[] = [];
    const log1 = (
      hoursAgo: number,
      actor: string,
      action: string,
      entityType: string,
      entityId: string | null,
      extra: Record<string, unknown> = {},
    ) =>
      logRows.push({
        actorId: actor,
        action,
        entityType,
        entityId,
        metadata: { demo: true, ...extra },
        createdAt: new Date(now.getTime() - hoursAgo * 3_600_000),
      });
    const leaveSample = leaveIds.length ? leaveIds : [null];
    log1(1, userId(103), 'ATTENDANCE_CHECKED_IN', 'Attendance', null);
    log1(2, userId(112), 'ATTENDANCE_CHECKED_IN', 'Attendance', null);
    log1(3, userId(118), 'ATTENDANCE_CHECKED_IN', 'Attendance', null);
    log1(4, userId(105), 'WORK_SESSION_STARTED', 'WorkSession', null);
    log1(5, userId(107), 'LEAVE_REQUESTED', 'LeaveRequest', leaveSample[0]);
    log1(
      7,
      userId(106),
      'LEAVE_APPROVED',
      'LeaveRequest',
      leaveSample[1 % leaveSample.length],
    );
    log1(9, reviewer, 'EMPLOYEE_CREATED', 'Employee', empId(116));
    log1(10, reviewer, 'EMPLOYEE_CREATED', 'Employee', empId(111));
    log1(14, userId(101), 'PROJECT_UPDATED', 'Project', projectIds[0] ?? null);
    log1(20, userId(112), 'PROJECT_CREATED', 'Project', projectIds[2] ?? null);
    log1(24, reviewer, 'ATTENDANCE_CORRECTED', 'Attendance', null);
    log1(26, userId(108), 'WORK_SESSION_ENDED', 'WorkSession', null);
    log1(
      30,
      userId(117),
      'LEAVE_REQUESTED',
      'LeaveRequest',
      leaveSample[2 % leaveSample.length],
    );
    log1(
      34,
      userId(108),
      'LEAVE_REJECTED',
      'LeaveRequest',
      leaveSample[3 % leaveSample.length],
    );
    log1(40, userId(109), 'ATTENDANCE_CHECKED_IN', 'Attendance', null);
    log1(48, adminId, 'EMPLOYEE_UPDATED', 'Employee', empId(113));
    log1(52, userId(121), 'ATTENDANCE_MARKED', 'Attendance', null);
    log1(
      60,
      userId(104),
      'LEAVE_REQUESTED',
      'LeaveRequest',
      leaveSample[4 % leaveSample.length],
    );
    log1(66, userId(101), 'PROJECT_UPDATED', 'Project', projectIds[3] ?? null);
    log1(72, reviewer, 'ATTENDANCE_MARKED', 'Attendance', null);
    log1(80, userId(110), 'ATTENDANCE_CHECKED_IN', 'Attendance', null);
    log1(
      96,
      userId(106),
      'LEAVE_APPROVED',
      'LeaveRequest',
      leaveSample[5 % leaveSample.length],
    );
    await prisma.auditLog.createMany({ data: logRows });
    added('audit_logs', logRows.length);
  }

  // ---- page-visit history (Activity page) --------------------------------------------------------------------------------------------
  const demoUserIds = PEOPLE.map((p) => emp.get(p.code)!.userId);
  const haveSessions = await prisma.userSession.count({
    where: { userId: { in: demoUserIds } },
  });
  if (haveSessions === 0) {
    const sessionRowsA: Prisma.UserSessionCreateManyInput[] = [];
    const visitRows: Prisma.PageVisitCreateManyInput[] = [];
    const active = PEOPLE.filter(
      (p) =>
        Number(p.code.slice(4)) <= 125 &&
        !['DEMO111', 'DEMO116'].includes(p.code),
    );
    for (const p of active) {
      const n = Number(p.code.slice(4));
      for (const day of recentWeekdays.slice(-5)) {
        if (day < p.joined) continue;
        const r = rng(`${p.code}:${day}:session`);
        const startMin =
          SHIFT_MINUTES[p.shift].start + Math.floor(r() * 20) - 10;
        const endMin = startMin + 7 * 60 + Math.floor(r() * 90);
        const sessionId = randomUUID();
        sessionRowsA.push({
          id: sessionId,
          userId: userId(n),
          startedAt: at(day, startMin),
          lastActiveAt: at(day, endMin),
          endedAt: at(day, endMin),
          currentPath: '/dashboard',
          status: 'ENDED',
        });
        let cursor = startMin;
        const visits = 4 + Math.floor(r() * 3);
        for (let v = 0; v < visits; v += 1) {
          const [url, pageName] = pick(r, OFFSETS_SESSION_PAGES);
          const minutes = 5 + Math.floor(r() * 50);
          visitRows.push({
            userId: userId(n),
            sessionId,
            url,
            pageName,
            visitedAt: at(day, cursor),
            leftAt: at(day, cursor + minutes),
            durationSeconds: minutes * 60,
          });
          cursor += minutes + Math.floor(r() * 40);
        }
      }
    }
    for (const part of chunk(sessionRowsA))
      await prisma.userSession.createMany({ data: part });
    for (const part of chunk(visitRows))
      await prisma.pageVisit.createMany({ data: part });
    added('user_sessions', sessionRowsA.length);
    added('page_visits', visitRows.length);
  }

  // ---- second batch (128+): teams and projects ----------------------------------------------------------------------------------------
  for (const [code, numbers] of Object.entries(TEAM_ADDITIONS)) {
    const team = await prisma.team.findUnique({ where: { code } });
    if (!team) continue;
    const have = new Set(
      (
        await prisma.teamMember.findMany({
          where: { teamId: team.id },
          select: { employeeId: true },
        })
      ).map((m) => m.employeeId),
    );
    const rows = uniqueRemapped(numbers)
      .filter((n) => !have.has(empId(n)))
      .map((n) => ({
        teamId: team.id,
        employeeId: empId(n),
        joinedAt: dateOnly(
          personByNumber.get(n)!.joined > '2024-01-01'
            ? personByNumber.get(n)!.joined
            : '2024-01-01',
        ),
      }));
    if (rows.length > 0) {
      await prisma.teamMember.createMany({ data: rows, skipDuplicates: true });
      added('team_members', rows.length);
    }
  }

  for (const [projectCode, members] of Object.entries(PROJECT_ADDITIONS)) {
    const project = await prisma.project.findUnique({ where: { projectCode } });
    if (!project) continue;
    const have = new Set(
      (
        await prisma.projectMember.findMany({
          where: { projectId: project.id },
          select: { employeeId: true },
        })
      ).map((m) => m.employeeId),
    );
    const projectStart = project.startDate ? ymd(project.startDate) : TODAY;
    const rows = members
      .filter(([n]) => !have.has(empId(n)))
      .map(([n, role]) => {
        const joined = personByNumber.get(n)!.joined;
        return {
          projectId: project.id,
          employeeId: empId(n),
          role,
          joinedAt: dateOnly(joined > projectStart ? joined : projectStart),
        };
      });
    if (rows.length > 0) {
      await prisma.projectMember.createMany({
        data: rows,
        skipDuplicates: true,
      });
      added('project_members', rows.length);
    }
  }

  // ---- summary ---------------------------------------------------------------------------------------------------------------------------
  log();
  log('Added:');
  const width = Math.max(...Object.keys(tally).map((k) => k.length), 5);
  for (const [table, count] of Object.entries(tally))
    log(`  ${table.padEnd(width)}  ${count}`);
  if (Object.keys(tally).length === 0)
    log('  (nothing: everything was already there)');
  log();
  log(`Demo logins (password ${DEMO_PASSWORD}):`);
  for (const n of [101, 102, 115, 117, 121, 124, 103, 113]) {
    const p = personByNumber.get(n)!;
    log(
      `  ${emailOf(p).padEnd(44)} ${p.role.padEnd(16)} ${p.first} ${p.last}, ${p.desig}`,
    );
  }
}

/** Same numbering as the app's billing code: INV-2026-0004, PAY-2026-0002. */
async function nextNumber(
  prisma: PrismaClient,
  prefix: 'INV' | 'PAY',
  date: Date,
) {
  const key = `${prefix}-${date.getUTCFullYear()}`;
  const sequence = await prisma.billingSequence.upsert({
    where: { key },
    create: { key, lastValue: 1 },
    update: { lastValue: { increment: 1 } },
  });
  return `${key}-${String(sequence.lastValue).padStart(4, '0')}`;
}

/** Same tagging as the app's asset code: BW-LAP-001. */
async function nextAssetTag(prisma: PrismaClient, categoryCode: string) {
  const key = `AST-${categoryCode}`;
  const sequence = await prisma.billingSequence.upsert({
    where: { key },
    create: { key, lastValue: 1 },
    update: { lastValue: { increment: 1 } },
  });
  return `BW-${categoryCode}-${String(sequence.lastValue).padStart(3, '0')}`;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
