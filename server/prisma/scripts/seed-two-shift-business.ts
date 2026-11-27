/**
 * Business demo data for the two-shift crew (the SHF people from seed-two-shift-data.ts):
 * clients, six client projects with boards, tasks, members and targets, invoices with
 * payments, and company assets with assignments, maintenance and requests.
 *
 * The people the demo specs call "101 ... 130" are mapped onto the 30 SHF employees
 * (Morning crew first, then Night), so owners, members, assignees and asset holders
 * are real people in this database. Project chat rooms are created empty.
 *
 * ADD ONLY and safe to run twice: clients (by GSTIN), projects (by code) and assets (by
 * DMO- serial) that already exist are skipped. Run seed-two-shift-data.ts first.
 *
 *   npx tsx prisma/scripts/seed-two-shift-business.ts --yes
 */

import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { randomUUID } from 'node:crypto';
import { Prisma, PrismaClient } from '../../generated/prisma/client';
const TIMEZONE = 'Asia/Kolkata';

// --- tiny helpers ------------------------------------------------------------

const tally: Record<string, number> = {};
const added = (table: string, count: number) => {
  if (count > 0) tally[table] = (tally[table] ?? 0) + count;
};
const log = (message = '') => console.log(message);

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
const dateOnly = (key: string) => new Date(`${key}T00:00:00Z`);
/** `minutes` after midnight (Asia/Kolkata) on the given day. */
const at = (key: string, minutes: number) =>
  new Date(new Date(`${key}T00:00:00+05:30`).getTime() + minutes * 60_000);
const money = (n: number) => Math.round(n * 100) / 100;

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

// --- main --------------------------------------------------------------------

async function main() {
  if (!process.argv.includes('--yes')) {
    const host = (process.env.DATABASE_URL ?? '')
      .replace(/^.*@/, '')
      .replace(/\/.*$/, '');
    log(
      `This adds clients, projects, invoices and assets to: ${host || '(DATABASE_URL not set)'}`,
    );
    log(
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
    await seed(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

async function seed(prisma: PrismaClient) {
  log(`Today (${TIMEZONE}): ${TODAY}`);

  const admin = await prisma.user.findUnique({
    where: { email: 'admin@company.com' },
  });
  if (!admin)
    throw new Error(
      'Expected the Super Admin user admin@company.com to exist.',
    );
  const adminId = admin.id;

  // The 30 SHF people, Morning crew first. Spec number n (101...130) -> roster[(n - 101) % 30].
  const people = await prisma.employee.findMany({
    where: { employeeCode: { startsWith: 'SHF' } },
    select: { id: true, userId: true, employeeCode: true },
  });
  if (people.length < 30)
    throw new Error(
      'Run seed-two-shift-data.ts first (expected 30 SHF employees).',
    );
  const roster = [...people].sort((x, y) =>
    x.employeeCode.localeCompare(y.employeeCode),
  );
  const slot = (n: number) =>
    roster[(((n - 101) % roster.length) + roster.length) % roster.length];
  const empId = (n: number) => slot(n).id;
  const uniqueRemapped = (numbers: number[]) => [...new Set(numbers)];

  // The wipe left the old invoice / payment / asset counters behind; start numbering again from 1
  // when there is nothing yet that uses them.
  if (
    (await prisma.invoice.count()) === 0 &&
    (await prisma.asset.count()) === 0
  ) {
    await prisma.billingSequence.deleteMany({
      where: {
        OR: [
          { key: { startsWith: 'INV-' } },
          { key: { startsWith: 'PAY-' } },
          { key: { startsWith: 'AST-' } },
        ],
      },
    });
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
    await prisma.chatChannel.create({
      data: { type: 'PROJECT', projectId: project.id, name: spec.name },
    });
    added('chat_channels', 1);
  }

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

  log('\nAdded:');
  const entries = Object.entries(tally);
  const width = Math.max(...entries.map(([k]) => k.length), 5);
  for (const [table, count] of entries)
    log(`  ${table.padEnd(width)}  ${count}`);
  if (!entries.length) log('  (nothing: everything was already there)');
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
