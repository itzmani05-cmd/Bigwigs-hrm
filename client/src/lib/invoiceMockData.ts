// Static sample data for the Invoice & Billing module UI. There is no backend
// support for clients/invoices/payments yet, so these screens render this
// placeholder data the same way the Payroll module's screens do (see
// lib/payrollMockData.ts) until that API work lands.

export type InvoiceStatus = 'PAID' | 'PARTIALLY_PAID' | 'PENDING' | 'OVERDUE'
export type ClientStatus = 'ACTIVE' | 'INACTIVE'

export const formatInr = (value: number) => `₹${value.toLocaleString('en-IN')}`

export interface ClientInvoiceEntry {
  invoiceNo: string
  date: string
  amount: number
  status: InvoiceStatus
}

export interface MockClient {
  id: number
  name: string
  contactPerson: string
  contactRole: string
  email: string
  phone: string
  location: string
  industry: string
  industryLabel: string
  projects: number
  totalBilled: number
  status: ClientStatus
  website: string
  gstin: string
  billingAddressLines: string[]
  totalInvoices: number
  outstanding: number
  recentInvoices: ClientInvoiceEntry[]
}

export const mockClients: MockClient[] = [
  {
    id: 1,
    name: 'Acme Technologies',
    contactPerson: 'Ramesh Kumar',
    contactRole: 'CEO',
    email: 'ramesh@acmetech.com',
    phone: '+91 98765 43210',
    location: 'Chennai, TN',
    industry: 'IT Services',
    industryLabel: 'IT Services & Consulting',
    projects: 3,
    totalBilled: 420000,
    status: 'ACTIVE',
    website: 'www.acmetech.com',
    gstin: '33AAACA1234F1Z5',
    billingAddressLines: ['No. 42, Tech Park Road', 'OMR, Chennai - 600042', 'Tamil Nadu, India'],
    totalInvoices: 8,
    outstanding: 75000,
    recentInvoices: [
      { invoiceNo: 'INV-2026-0015', date: '10 Sep 2026', amount: 120000, status: 'PAID' },
      { invoiceNo: 'INV-2026-0010', date: '12 Aug 2026', amount: 100000, status: 'PARTIALLY_PAID' },
      { invoiceNo: 'INV-2026-0004', date: '15 Jul 2026', amount: 80000, status: 'OVERDUE' },
    ],
  },
  {
    id: 2,
    name: 'Global Solutions',
    contactPerson: 'Priya Sharma',
    contactRole: 'Director',
    email: 'priya@globalsol.com',
    phone: '+91 98765 12345',
    location: 'Bangalore, KA',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 2,
    totalBilled: 375000,
    status: 'ACTIVE',
    website: 'www.globalsol.com',
    gstin: '29AABCG5678H1Z3',
    billingAddressLines: ['4th Floor, Prestige Towers', 'MG Road, Bangalore - 560001', 'Karnataka, India'],
    totalInvoices: 6,
    outstanding: 42500,
    recentInvoices: [
      { invoiceNo: 'INV-2026-0014', date: '05 Sep 2026', amount: 85000, status: 'PARTIALLY_PAID' },
      { invoiceNo: 'INV-2026-0005', date: '25 Jun 2026', amount: 40000, status: 'PAID' },
    ],
  },
  {
    id: 3,
    name: 'Sunrise Pvt Ltd',
    contactPerson: 'Arun Prakash',
    contactRole: 'Founder',
    email: 'arun@sunrise.co.in',
    phone: '+91 87654 32109',
    location: 'Coimbatore, TN',
    industry: 'Manufacturing',
    industryLabel: 'Manufacturing',
    projects: 4,
    totalBilled: 290000,
    status: 'ACTIVE',
    website: 'www.sunrise.co.in',
    gstin: '33AACCS4321K1Z8',
    billingAddressLines: ['12, Avinashi Road', 'Peelamedu, Coimbatore - 641004', 'Tamil Nadu, India'],
    totalInvoices: 7,
    outstanding: 240000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0013', date: '01 Sep 2026', amount: 240000, status: 'OVERDUE' }],
  },
  {
    id: 4,
    name: 'NextGen Edu Trust',
    contactPerson: 'Karthik V',
    contactRole: 'Managing Trustee',
    email: 'karthik@nextgenedu.in',
    phone: '+91 90000 11122',
    location: 'Trichy, TN',
    industry: 'Education',
    industryLabel: 'Education',
    projects: 2,
    totalBilled: 240000,
    status: 'ACTIVE',
    website: 'www.nextgenedu.in',
    gstin: '33AAJCN2345L1Z1',
    billingAddressLines: ['22, Bharathidasan Salai', 'Cantonment, Trichy - 620001', 'Tamil Nadu, India'],
    totalInvoices: 4,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0001', date: '10 Jun 2026', amount: 30000, status: 'PARTIALLY_PAID' }],
  },
  {
    id: 5,
    name: 'Techno India',
    contactPerson: 'Sneha Iyer',
    contactRole: 'HR Manager',
    email: 'sneha@technoindia.com',
    phone: '+91 99887 66554',
    location: 'Hyderabad, TS',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 1,
    totalBilled: 110000,
    status: 'ACTIVE',
    website: 'www.technoindia.com',
    gstin: '36AABCT6789M1Z6',
    billingAddressLines: ['Plot 18, Hitech City', 'Madhapur, Hyderabad - 500081', 'Telangana, India'],
    totalInvoices: 3,
    outstanding: 60000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0012', date: '28 Aug 2026', amount: 60000, status: 'PENDING' }],
  },
  {
    id: 6,
    name: 'C3 Institute',
    contactPerson: 'Vignesh S',
    contactRole: 'Operations Head',
    email: 'vignesh@c3institute.com',
    phone: '+91 88776 55443',
    location: 'Chennai, TN',
    industry: 'Education',
    industryLabel: 'Education',
    projects: 2,
    totalBilled: 95000,
    status: 'ACTIVE',
    website: 'www.c3institute.com',
    gstin: '33AADCC3456N1Z4',
    billingAddressLines: ['9, Anna Salai', 'Teynampet, Chennai - 600018', 'Tamil Nadu, India'],
    totalInvoices: 2,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0008', date: '20 Jul 2026', amount: 95000, status: 'PAID' }],
  },
  {
    id: 7,
    name: 'Bright Minds',
    contactPerson: 'Anitha R',
    contactRole: 'Director',
    email: 'anitha@brightminds.org',
    phone: '+91 77665 44321',
    location: 'Madurai, TN',
    industry: 'Education',
    industryLabel: 'Education',
    projects: 1,
    totalBilled: 80000,
    status: 'INACTIVE',
    website: 'www.brightminds.org',
    gstin: '33AABCB7890P1Z2',
    billingAddressLines: ['56, North Veli Street', 'Madurai - 625001', 'Tamil Nadu, India'],
    totalInvoices: 2,
    outstanding: 45000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0009', date: '30 Jul 2026', amount: 45000, status: 'OVERDUE' }],
  },
  {
    id: 8,
    name: 'Vikrex Systems',
    contactPerson: 'Vikram N',
    contactRole: 'CTO',
    email: 'vikram@vertexsys.com',
    phone: '+91 99876 33221',
    location: 'Pune, MH',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 1,
    totalBilled: 75000,
    status: 'ACTIVE',
    website: 'www.vertexsys.com',
    gstin: '27AABCV1235Q1Z0',
    billingAddressLines: ['B-7, Hinjewadi Phase 2', 'Pune - 411057', 'Maharashtra, India'],
    totalInvoices: 2,
    outstanding: 75000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0006', date: '05 Jul 2026', amount: 75000, status: 'OVERDUE' }],
  },
  {
    id: 9,
    name: 'Innovate Labs',
    contactPerson: 'Rahul Mehta',
    contactRole: 'Founder',
    email: 'rahul@innovatelabs.com',
    phone: '+91 88765 11223',
    location: 'Mumbai, MH',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 1,
    totalBilled: 60000,
    status: 'ACTIVE',
    website: 'www.innovatelabs.com',
    gstin: '27AAACI2346R1Z9',
    billingAddressLines: ['Unit 5, BKC', 'Bandra East, Mumbai - 400051', 'Maharashtra, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0001-A', date: '05 Jun 2026', amount: 60000, status: 'PAID' }],
  },
  {
    id: 10,
    name: 'GreenLeaf Foundation',
    contactPerson: 'Divya S',
    contactRole: 'Program Manager',
    email: 'divya@greenleaf.org',
    phone: '+91 97432 22110',
    location: 'Bangalore, KA',
    industry: 'NGO',
    industryLabel: 'Non-profit',
    projects: 1,
    totalBilled: 50000,
    status: 'INACTIVE',
    website: 'www.greenleaf.org',
    gstin: '29AABCG7891S1Z7',
    billingAddressLines: ['21, Indiranagar 1st Stage', 'Bangalore - 560038', 'Karnataka, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0007', date: '12 Jul 2026', amount: 50000, status: 'PAID' }],
  },
  {
    id: 11,
    name: 'Sunshine Retailers',
    contactPerson: 'Meena K',
    contactRole: 'Owner',
    email: 'meena@sunshineretail.com',
    phone: '+91 98123 45678',
    location: 'Ahmedabad, GJ',
    industry: 'Retail',
    industryLabel: 'Retail',
    projects: 2,
    totalBilled: 145000,
    status: 'ACTIVE',
    website: 'www.sunshineretail.com',
    gstin: '24AABCS3456T1Z5',
    billingAddressLines: ['C.G. Road', 'Navrangpura, Ahmedabad - 380009', 'Gujarat, India'],
    totalInvoices: 3,
    outstanding: 20000,
    recentInvoices: [],
  },
  {
    id: 12,
    name: 'Quantum Softtech',
    contactPerson: 'Arjun Rao',
    contactRole: 'CTO',
    email: 'arjun@quantumsoft.in',
    phone: '+91 90124 55667',
    location: 'Bangalore, KA',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 3,
    totalBilled: 210000,
    status: 'ACTIVE',
    website: 'www.quantumsoft.in',
    gstin: '29AABCQ4567U1Z1',
    billingAddressLines: ['Outer Ring Road', 'Marathahalli, Bangalore - 560037', 'Karnataka, India'],
    totalInvoices: 5,
    outstanding: 65000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0002', date: '15 Jun 2026', amount: 65000, status: 'PENDING' }],
  },
  {
    id: 13,
    name: 'Coastal Logistics',
    contactPerson: 'Suresh Menon',
    contactRole: 'Ops Manager',
    email: 'suresh@coastallog.com',
    phone: '+91 99011 22334',
    location: 'Kochi, KL',
    industry: 'Logistics',
    industryLabel: 'Logistics',
    projects: 1,
    totalBilled: 68000,
    status: 'ACTIVE',
    website: 'www.coastallog.com',
    gstin: '32AABCC5678V1Z8',
    billingAddressLines: ['Marine Drive', 'Ernakulam, Kochi - 682031', 'Kerala, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0018', date: '02 Jun 2026', amount: 40000, status: 'PAID' }],
  },
  {
    id: 14,
    name: 'Everest Builders',
    contactPerson: 'Rakesh Jain',
    contactRole: 'Director',
    email: 'rakesh@everestbuild.co.in',
    phone: '+91 98211 33445',
    location: 'Jaipur, RJ',
    industry: 'Real Estate',
    industryLabel: 'Real Estate',
    projects: 2,
    totalBilled: 185000,
    status: 'ACTIVE',
    website: 'www.everestbuild.co.in',
    gstin: '08AABCE6789W1Z4',
    billingAddressLines: ['Tonk Road', 'Jaipur - 302015', 'Rajasthan, India'],
    totalInvoices: 3,
    outstanding: 30000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0019', date: '28 May 2026', amount: 65000, status: 'PAID' }],
  },
  {
    id: 15,
    name: 'Pinnacle Health',
    contactPerson: 'Dr. Anjali Rao',
    contactRole: 'Admin Head',
    email: 'anjali@pinnaclehealth.in',
    phone: '+91 97022 44556',
    location: 'Pune, MH',
    industry: 'Healthcare',
    industryLabel: 'Healthcare',
    projects: 1,
    totalBilled: 92000,
    status: 'ACTIVE',
    website: 'www.pinnaclehealth.in',
    gstin: '27AABCP7890X1Z1',
    billingAddressLines: ['Baner Road', 'Pune - 411045', 'Maharashtra, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0020', date: '20 May 2026', amount: 58000, status: 'PAID' }],
  },
  {
    id: 16,
    name: 'Urban Threads',
    contactPerson: 'Kavitha S',
    contactRole: 'Founder',
    email: 'kavitha@urbanthreads.in',
    phone: '+91 96033 55667',
    location: 'Surat, GJ',
    industry: 'Retail',
    industryLabel: 'Retail',
    projects: 1,
    totalBilled: 54000,
    status: 'INACTIVE',
    website: 'www.urbanthreads.in',
    gstin: '24AABCU8901Y1Z8',
    billingAddressLines: ['Ring Road', 'Surat - 395002', 'Gujarat, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [],
  },
  {
    id: 17,
    name: 'Zenith Consulting',
    contactPerson: 'Deepak Verma',
    contactRole: 'Partner',
    email: 'deepak@zenithconsult.com',
    phone: '+91 95044 66778',
    location: 'Delhi, DL',
    industry: 'Consulting',
    industryLabel: 'Consulting',
    projects: 3,
    totalBilled: 265000,
    status: 'ACTIVE',
    website: 'www.zenithconsult.com',
    gstin: '07AABCZ9012Z1Z5',
    billingAddressLines: ['Connaught Place', 'New Delhi - 110001', 'Delhi, India'],
    totalInvoices: 4,
    outstanding: 42000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0021', date: '15 May 2026', amount: 42000, status: 'PAID' }],
  },
  {
    id: 18,
    name: 'Harvest Foods',
    contactPerson: 'Lakshmi N',
    contactRole: 'Owner',
    email: 'lakshmi@harvestfoods.in',
    phone: '+91 94055 77889',
    location: 'Coimbatore, TN',
    industry: 'Food & Beverage',
    industryLabel: 'Food & Beverage',
    projects: 1,
    totalBilled: 47000,
    status: 'ACTIVE',
    website: 'www.harvestfoods.in',
    gstin: '33AABCH0123A1Z2',
    billingAddressLines: ['Race Course Road', 'Coimbatore - 641018', 'Tamil Nadu, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0022', date: '10 May 2026', amount: 28000, status: 'PAID' }],
  },
  {
    id: 19,
    name: 'Skyline Realty',
    contactPerson: 'Manoj Gupta',
    contactRole: 'Director',
    email: 'manoj@skylinerealty.in',
    phone: '+91 93066 88990',
    location: 'Gurgaon, HR',
    industry: 'Real Estate',
    industryLabel: 'Real Estate',
    projects: 2,
    totalBilled: 135000,
    status: 'ACTIVE',
    website: 'www.skylinerealty.in',
    gstin: '06AABCS1234B1Z9',
    billingAddressLines: ['Cyber City', 'Gurgaon - 122002', 'Haryana, India'],
    totalInvoices: 2,
    outstanding: 25000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0023', date: '05 May 2026', amount: 51000, status: 'PAID' }],
  },
  {
    id: 20,
    name: 'Northstar Media',
    contactPerson: 'Ritu Kapoor',
    contactRole: 'Producer',
    email: 'ritu@northstarmedia.in',
    phone: '+91 92077 99001',
    location: 'Mumbai, MH',
    industry: 'Media',
    industryLabel: 'Media & Entertainment',
    projects: 1,
    totalBilled: 58000,
    status: 'ACTIVE',
    website: 'www.northstarmedia.in',
    gstin: '27AABCN2345C1Z6',
    billingAddressLines: ['Andheri West', 'Mumbai - 400058', 'Maharashtra, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [{ invoiceNo: 'INV-2026-0024', date: '28 Apr 2026', amount: 47000, status: 'PAID' }],
  },
  {
    id: 21,
    name: 'BlueWave Tech',
    contactPerson: 'Sandeep Iyer',
    contactRole: 'VP Engineering',
    email: 'sandeep@bluewavetech.com',
    phone: '+91 91088 00112',
    location: 'Chennai, TN',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 2,
    totalBilled: 172000,
    status: 'ACTIVE',
    website: 'www.bluewavetech.com',
    gstin: '33AABCB3456D1Z3',
    billingAddressLines: ['Guindy Industrial Estate', 'Chennai - 600032', 'Tamil Nadu, India'],
    totalInvoices: 3,
    outstanding: 18000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0025', date: '20 Apr 2026', amount: 88000, status: 'PAID' }],
  },
  {
    id: 22,
    name: 'Golden Gate Exports',
    contactPerson: 'Farida Sheikh',
    contactRole: 'MD',
    email: 'farida@goldengate.in',
    phone: '+91 90099 11223',
    location: 'Surat, GJ',
    industry: 'Exports',
    industryLabel: 'Exports & Trading',
    projects: 1,
    totalBilled: 63000,
    status: 'ACTIVE',
    website: 'www.goldengate.in',
    gstin: '24AABCG4567E1Z0',
    billingAddressLines: ['Textile Market', 'Surat - 395003', 'Gujarat, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [],
  },
  {
    id: 23,
    name: 'Silverline Academy',
    contactPerson: 'Ganesh Pillai',
    contactRole: 'Principal',
    email: 'ganesh@silverline.edu.in',
    phone: '+91 89100 22334',
    location: 'Thiruvananthapuram, KL',
    industry: 'Education',
    industryLabel: 'Education',
    projects: 1,
    totalBilled: 41000,
    status: 'ACTIVE',
    website: 'www.silverline.edu.in',
    gstin: '32AABCS5678F1Z7',
    billingAddressLines: ['Vellayambalam', 'Thiruvananthapuram - 695010', 'Kerala, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [],
  },
  {
    id: 24,
    name: 'Maple Hospitality',
    contactPerson: 'Rina Das',
    contactRole: 'GM',
    email: 'rina@maplehotels.in',
    phone: '+91 88211 33445',
    location: 'Kolkata, WB',
    industry: 'Hospitality',
    industryLabel: 'Hospitality',
    projects: 1,
    totalBilled: 87000,
    status: 'ACTIVE',
    website: 'www.maplehotels.in',
    gstin: '19AABCM6789G1Z4',
    billingAddressLines: ['Park Street', 'Kolkata - 700016', 'West Bengal, India'],
    totalInvoices: 1,
    outstanding: 0,
    recentInvoices: [],
  },
  {
    id: 25,
    name: 'Orbit Analytics',
    contactPerson: 'Vivek Nair',
    contactRole: 'Founder',
    email: 'vivek@orbitanalytics.io',
    phone: '+91 87322 44556',
    location: 'Bangalore, KA',
    industry: 'IT Services',
    industryLabel: 'IT Services',
    projects: 2,
    totalBilled: 158000,
    status: 'ACTIVE',
    website: 'www.orbitanalytics.io',
    gstin: '29AABCO7890H1Z1',
    billingAddressLines: ['Koramangala', 'Bangalore - 560034', 'Karnataka, India'],
    totalInvoices: 2,
    outstanding: 36000,
    recentInvoices: [{ invoiceNo: 'INV-2026-0026', date: '15 Apr 2026', amount: 36000, status: 'PAID' }],
  },
]

export const clientIndustries = Array.from(new Set(mockClients.map((c) => c.industry))).sort()
export const clientLocations = Array.from(new Set(mockClients.map((c) => c.location))).sort()

export interface MockInvoice {
  invoiceNo: string
  client: string
  project: string
  invoiceDate: string
  dueDate: string
  amount: number
  status: InvoiceStatus
}

export const mockInvoices: MockInvoice[] = [
  { invoiceNo: 'INV-2026-0015', client: 'Acme Technologies', project: 'Website Development', invoiceDate: '10 Sep 2026', dueDate: '25 Sep 2026', amount: 120000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0014', client: 'Global Solutions', project: 'Mobile App', invoiceDate: '05 Sep 2026', dueDate: '20 Sep 2026', amount: 85000, status: 'PARTIALLY_PAID' },
  { invoiceNo: 'INV-2026-0013', client: 'Sunrise Pvt Ltd', project: 'ERP System', invoiceDate: '01 Sep 2026', dueDate: '15 Sep 2026', amount: 240000, status: 'OVERDUE' },
  { invoiceNo: 'INV-2026-0012', client: 'Techno India', project: 'IT Support', invoiceDate: '28 Aug 2026', dueDate: '12 Sep 2026', amount: 60000, status: 'PENDING' },
  { invoiceNo: 'INV-2026-0011', client: 'NextGen Solutions', project: 'LMS Development', invoiceDate: '20 Aug 2026', dueDate: '05 Sep 2026', amount: 95000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0010', client: 'Acme Technologies', project: 'Brand Refresh', invoiceDate: '12 Aug 2026', dueDate: '27 Aug 2026', amount: 100000, status: 'PARTIALLY_PAID' },
  { invoiceNo: 'INV-2026-0009', client: 'Bright Minds', project: 'Branding Package', invoiceDate: '30 Jul 2026', dueDate: '14 Aug 2026', amount: 45000, status: 'OVERDUE' },
  { invoiceNo: 'INV-2026-0008', client: 'C3 Institute', project: 'Learning Portal', invoiceDate: '20 Jul 2026', dueDate: '04 Aug 2026', amount: 95000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0007', client: 'GreenLeaf Foundation', project: 'Website Revamp', invoiceDate: '12 Jul 2026', dueDate: '27 Jul 2026', amount: 50000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0006', client: 'Vikrex Systems', project: 'Security Audit', invoiceDate: '05 Jul 2026', dueDate: '20 Jul 2026', amount: 75000, status: 'OVERDUE' },
  { invoiceNo: 'INV-2026-0005', client: 'Global Solutions', project: 'Support Retainer', invoiceDate: '25 Jun 2026', dueDate: '10 Jul 2026', amount: 40000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0004', client: 'Acme Technologies', project: 'Support Retainer', invoiceDate: '15 Jul 2026', dueDate: '30 Jul 2026', amount: 80000, status: 'OVERDUE' },
  { invoiceNo: 'INV-2026-0003', client: 'Innovate Labs', project: 'Mobile MVP', invoiceDate: '20 Jun 2026', dueDate: '05 Jul 2026', amount: 55000, status: 'PENDING' },
  { invoiceNo: 'INV-2026-0002', client: 'Quantum Softtech', project: 'API Integration', invoiceDate: '15 Jun 2026', dueDate: '30 Jun 2026', amount: 65000, status: 'PENDING' },
  { invoiceNo: 'INV-2026-0001', client: 'NextGen Solutions', project: 'Support Plan', invoiceDate: '10 Jun 2026', dueDate: '25 Jun 2026', amount: 30000, status: 'PARTIALLY_PAID' },
  { invoiceNo: 'INV-2026-0017', client: 'Sunrise Pvt Ltd', project: 'Maintenance', invoiceDate: '08 Jun 2026', dueDate: '23 Jun 2026', amount: 32000, status: 'PARTIALLY_PAID' },
  { invoiceNo: 'INV-2026-0018', client: 'Coastal Logistics', project: 'Fleet Tracker', invoiceDate: '02 Jun 2026', dueDate: '17 Jun 2026', amount: 40000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0019', client: 'Everest Builders', project: 'Site Portal', invoiceDate: '28 May 2026', dueDate: '12 Jun 2026', amount: 65000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0020', client: 'Pinnacle Health', project: 'Patient App', invoiceDate: '20 May 2026', dueDate: '04 Jun 2026', amount: 58000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0021', client: 'Zenith Consulting', project: 'Strategy Deck', invoiceDate: '15 May 2026', dueDate: '30 May 2026', amount: 42000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0022', client: 'Harvest Foods', project: 'Inventory Tool', invoiceDate: '10 May 2026', dueDate: '25 May 2026', amount: 28000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0023', client: 'Skyline Realty', project: 'Listings Site', invoiceDate: '05 May 2026', dueDate: '20 May 2026', amount: 51000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0024', client: 'Northstar Media', project: 'Streaming App', invoiceDate: '28 Apr 2026', dueDate: '13 May 2026', amount: 47000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0025', client: 'BlueWave Tech', project: 'Cloud Migration', invoiceDate: '20 Apr 2026', dueDate: '05 May 2026', amount: 88000, status: 'PAID' },
  { invoiceNo: 'INV-2026-0026', client: 'Orbit Analytics', project: 'Data Pipeline', invoiceDate: '15 Apr 2026', dueDate: '30 Apr 2026', amount: 36000, status: 'PAID' },
]

export const revenueTrendChart = [
  { month: 'Jan', invoiced: 300000, paid: 220000 },
  { month: 'Feb', invoiced: 450000, paid: 330000 },
  { month: 'Mar', invoiced: 420000, paid: 270000 },
  { month: 'Apr', invoiced: 330000, paid: 230000 },
  { month: 'May', invoiced: 470000, paid: 360000 },
  { month: 'Jun', invoiced: 620000, paid: 550000 },
  { month: 'Jul', invoiced: 570000, paid: 450000 },
  { month: 'Aug', invoiced: 550000, paid: 430000 },
  { month: 'Sep', invoiced: 920000, paid: 800000 },
]

export const invoiceStatusBreakdown: { label: string; count: number; pct: number; colorVar: string; badgeClass: string }[] = [
  { label: 'Paid', count: 14, pct: 58, colorVar: 'var(--color-success)', badgeClass: 'bg-success' },
  { label: 'Partially Paid', count: 4, pct: 17, colorVar: 'var(--color-info)', badgeClass: 'bg-info' },
  { label: 'Pending', count: 3, pct: 13, colorVar: 'var(--color-warning)', badgeClass: 'bg-warning' },
  { label: 'Overdue', count: 3, pct: 13, colorVar: 'var(--color-danger)', badgeClass: 'bg-danger' },
]

export const totalInvoicesCount = invoiceStatusBreakdown.reduce((sum, s) => sum + s.count, 0)

export interface UpcomingDueDate {
  day: string
  month: string
  client: string
  amount: number
  daysLeft: number
}

// Relative to today so the sample never shows due dates in the past.
const dueIn = (daysLeft: number) => {
  const date = new Date()
  date.setDate(date.getDate() + daysLeft)
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleString('en-US', { month: 'short' }),
    daysLeft,
  }
}

export const upcomingDueDates: UpcomingDueDate[] = [
  { ...dueIn(3), client: 'Sunrise Pvt Ltd', amount: 240000 },
  { ...dueIn(6), client: 'NextGen Solutions', amount: 75000 },
  { ...dueIn(8), client: 'Acme Technologies', amount: 110000 },
  { ...dueIn(13), client: 'Global Solutions', amount: 85000 },
]

// ---------------------------------------------------------------------------
// Full invoice records for the Invoices list page (data/invoicePage.png).
// Richer than mockInvoices above: carries GST/payment breakdown and a
// timeline, for the record detail side panel.
// ---------------------------------------------------------------------------

export type InvoiceRecordStatus = 'DRAFT' | 'SENT' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE'

export interface InvoiceTimelineEvent {
  label: string
  timestamp: string
  amount?: number
  tone: 'success' | 'info'
}

export interface MockInvoiceRecord {
  invoiceNo: string
  client: string
  clientIndustryLabel: string
  contactEmail: string
  contactPhone: string
  project: string
  invoiceDate: string
  dueDate: string
  amount: number
  gstRate: number
  discount: number
  status: InvoiceRecordStatus
  amountPaid: number
  timeline: InvoiceTimelineEvent[]
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const formatMockDate = (date: Date) =>
  `${String(date.getDate()).padStart(2, '0')} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`

const addDays = (date: Date, days: number) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

const buildInvoiceTimeline = (
  status: InvoiceRecordStatus,
  invoiceDate: string,
  total: number,
  amountPaid: number,
): InvoiceTimelineEvent[] => {
  const created: InvoiceTimelineEvent = { label: 'Invoice created', timestamp: `${invoiceDate}, 04:10 PM`, tone: 'info' }
  const sent: InvoiceTimelineEvent = { label: 'Invoice sent to client', timestamp: `${invoiceDate}, 04:15 PM`, tone: 'info' }

  if (status === 'DRAFT') return [created]
  if (status === 'SENT' || status === 'OVERDUE') return [sent, created]
  if (status === 'PARTIALLY_PAID') {
    return [{ label: 'Payment recorded', timestamp: `${invoiceDate}, 10:30 AM`, amount: amountPaid, tone: 'success' }, sent, created]
  }
  return [
    { label: 'Payment recorded', timestamp: `${invoiceDate}, 10:30 AM`, amount: total, tone: 'success' },
    { label: 'Invoice marked as Paid', timestamp: `${invoiceDate}, 10:30 AM`, tone: 'success' },
    sent,
    created,
  ]
}

const buildInvoiceRecord = (
  invoiceNo: string,
  client: MockClient,
  project: string,
  invoiceDate: string,
  dueDate: string,
  amount: number,
  status: InvoiceRecordStatus,
): MockInvoiceRecord => {
  const gstRate = 18
  const discount = 0
  const total = Math.round(amount * (1 + gstRate / 100)) - discount
  const amountPaid = status === 'PAID' ? total : status === 'PARTIALLY_PAID' ? Math.round(total * 0.5) : 0
  return {
    invoiceNo,
    client: client.name,
    clientIndustryLabel: client.industryLabel,
    contactEmail: client.email,
    contactPhone: client.phone,
    project,
    invoiceDate,
    dueDate,
    amount,
    gstRate,
    discount,
    status,
    amountPaid,
    timeline: buildInvoiceTimeline(status, invoiceDate, total, amountPaid),
  }
}

const clientByName = (name: string) => mockClients.find((c) => c.name === name)!

const handWrittenInvoiceRecords: MockInvoiceRecord[] = [
  buildInvoiceRecord('INV-2026-0048', clientByName('Acme Technologies'), 'Website Development', '20 Sep 2026', '30 Sep 2026', 120000, 'PAID'),
  buildInvoiceRecord('INV-2026-0047', clientByName('Global Solutions'), 'Mobile App', '18 Sep 2026', '03 Oct 2026', 85000, 'PARTIALLY_PAID'),
  buildInvoiceRecord('INV-2026-0046', clientByName('Sunrise Pvt Ltd'), 'ERP System', '15 Sep 2026', '30 Sep 2026', 240000, 'OVERDUE'),
  buildInvoiceRecord('INV-2026-0045', clientByName('NextGen Edu Trust'), 'LMS Platform', '12 Sep 2026', '26 Sep 2026', 75000, 'SENT'),
  buildInvoiceRecord('INV-2026-0044', clientByName('C3 Institute'), 'Website Revamp', '10 Sep 2026', '25 Sep 2026', 110000, 'PAID'),
  buildInvoiceRecord('INV-2026-0043', clientByName('Techno India'), 'IT Support', '05 Sep 2026', '20 Sep 2026', 60000, 'OVERDUE'),
  buildInvoiceRecord('INV-2026-0042', clientByName('Bright Minds'), 'Design Services', '01 Sep 2026', '15 Sep 2026', 80000, 'PAID'),
  buildInvoiceRecord('INV-2026-0041', clientByName('Vikrex Systems'), 'Maintenance', '28 Aug 2026', '12 Sep 2026', 95000, 'PARTIALLY_PAID'),
  buildInvoiceRecord('INV-2026-0040', clientByName('Innovate Labs'), 'Consulting', '25 Aug 2026', '10 Sep 2026', 150000, 'SENT'),
  buildInvoiceRecord('INV-2026-0039', clientByName('GreenLeaf Foundation'), 'Portal Development', '20 Aug 2026', '05 Sep 2026', 50000, 'DRAFT'),
]

// Status plan for the remaining 38 records (0038 down to 0001), chosen so the
// full set of 48 matches the tab counts in the design: Draft 6, Sent 10,
// Partially Paid 8, Paid 20, Overdue 4.
const remainingStatusPlan: InvoiceRecordStatus[] = [
  'PAID', 'SENT', 'PAID', 'PARTIALLY_PAID', 'PAID', 'DRAFT', 'PAID', 'SENT', 'PAID', 'OVERDUE',
  'PAID', 'PARTIALLY_PAID', 'SENT', 'PAID', 'DRAFT', 'PAID', 'SENT', 'PAID', 'PARTIALLY_PAID', 'PAID',
  'SENT', 'PAID', 'DRAFT', 'PAID', 'SENT', 'PARTIALLY_PAID', 'PAID', 'SENT', 'PAID', 'DRAFT',
  'PAID', 'SENT', 'PARTIALLY_PAID', 'PAID', 'SENT', 'PAID', 'DRAFT', 'PAID',
]

const projectPool = [
  'Brand Refresh', 'Support Retainer', 'API Integration', 'Cloud Migration', 'Data Pipeline', 'Security Audit',
  'Inventory Tool', 'Listings Site', 'Streaming App', 'Fleet Tracker', 'Site Portal', 'Patient App',
  'Strategy Deck', 'Onboarding Portal', 'Analytics Dashboard', 'Payment Gateway', 'CRM Setup', 'Landing Page',
]

let dateCursor = new Date(2026, 7, 20) // 20 Aug 2026, just before the last hand-written record
const generatedInvoiceRecords: MockInvoiceRecord[] = remainingStatusPlan.map((status, i) => {
  const num = 38 - i
  const client = mockClients[i % mockClients.length]
  const project = projectPool[i % projectPool.length]
  dateCursor = addDays(dateCursor, -4)
  const invoiceDate = formatMockDate(dateCursor)
  const dueDate = formatMockDate(addDays(dateCursor, 15))
  const amount = 30000 + ((i * 9173) % 220000)
  return buildInvoiceRecord(`INV-2026-${String(num).padStart(4, '0')}`, client, project, invoiceDate, dueDate, amount, status)
})

export const mockInvoiceRecords: MockInvoiceRecord[] = [...handWrittenInvoiceRecords, ...generatedInvoiceRecords]

export const invoiceRecordStatusCounts = mockInvoiceRecords.reduce(
  (acc, invoice) => {
    acc[invoice.status] = (acc[invoice.status] ?? 0) + 1
    return acc
  },
  {} as Record<InvoiceRecordStatus, number>,
)

// ---------------------------------------------------------------------------
// Payments received, for the Payments page (data/paymentPage.png).
// ---------------------------------------------------------------------------

export type PaymentMethod = 'Bank Transfer' | 'UPI' | 'Cheque' | 'Cash'
export type PaymentStatus = 'COMPLETED' | 'PENDING' | 'FAILED'

export interface MockPayment {
  transactionId: string
  paymentDate: string
  client: string
  invoiceNo: string
  amount: number
  method: PaymentMethod
  referenceNo: string
  status: PaymentStatus
  notes: string
}

const referenceNoFor = (method: PaymentMethod, seed: number) => {
  if (method === 'Bank Transfer') return `UTR${100000000 + seed}`
  if (method === 'UPI') return `UPI/${300000000 + seed}`
  if (method === 'Cheque') return `CHQ${100000 + seed}`
  return `CASH${String(seed).padStart(3, '0')}`
}

const handWrittenPayments: MockPayment[] = [
  { transactionId: 'PAY-2026-0012', paymentDate: '25 Sep 2026', client: 'Acme Technologies', invoiceNo: 'INV-2026-0048', amount: 120000, method: 'Bank Transfer', referenceNo: 'UTR128456789', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0011', paymentDate: '24 Sep 2026', client: 'NextGen Edu Trust', invoiceNo: 'INV-2026-0045', amount: 75000, method: 'UPI', referenceNo: 'UPI/362548912', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0010', paymentDate: '20 Sep 2026', client: 'Global Solutions', invoiceNo: 'INV-2026-0047', amount: 50000, method: 'Bank Transfer', referenceNo: 'UTR987654321', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0009', paymentDate: '18 Sep 2026', client: 'Sunrise Pvt Ltd', invoiceNo: 'INV-2026-0046', amount: 100000, method: 'Cheque', referenceNo: 'CHQ123456', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0008', paymentDate: '15 Sep 2026', client: 'Bright Minds', invoiceNo: 'INV-2026-0042', amount: 40000, method: 'Bank Transfer', referenceNo: 'UTR556677889', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0007', paymentDate: '10 Sep 2026', client: 'C3 Institute', invoiceNo: 'INV-2026-0044', amount: 60000, method: 'UPI', referenceNo: 'UPI/998877665', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0006', paymentDate: '05 Sep 2026', client: 'Techno India', invoiceNo: 'INV-2026-0043', amount: 30000, method: 'Cash', referenceNo: 'CASH001', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0005', paymentDate: '28 Aug 2026', client: 'Vikrex Systems', invoiceNo: 'INV-2026-0041', amount: 95000, method: 'Bank Transfer', referenceNo: 'UTR334455665', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0004', paymentDate: '25 Aug 2026', client: 'Innovate Labs', invoiceNo: 'INV-2026-0040', amount: 100000, method: 'Bank Transfer', referenceNo: 'UTR778899001', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0003', paymentDate: '20 Aug 2026', client: 'GreenLeaf Foundation', invoiceNo: 'INV-2026-0039', amount: 50000, method: 'UPI', referenceNo: 'UPI/445566778', status: 'COMPLETED', notes: 'Full payment received.' },
  // Extra history for Acme Technologies, surfaced in the "Recent Payments from Acme Technologies" panel.
  { transactionId: 'PAY-2026-0002', paymentDate: '15 Aug 2026', client: 'Acme Technologies', invoiceNo: 'INV-2026-0032', amount: 80000, method: 'Bank Transfer', referenceNo: 'UTR221199887', status: 'COMPLETED', notes: 'Full payment received.' },
  { transactionId: 'PAY-2026-0001', paymentDate: '10 Jul 2026', client: 'Acme Technologies', invoiceNo: 'INV-2026-0028', amount: 100000, method: 'UPI', referenceNo: 'UPI/113355779', status: 'COMPLETED', notes: 'Full payment received.' },
]

const paymentMethodPool: PaymentMethod[] = ['Bank Transfer', 'UPI', 'Cheque', 'Cash']

let paymentDateCursor = new Date(2026, 6, 10) // 10 Jul 2026, just before the last hand-written payment
const generatedPayments: MockPayment[] = Array.from({ length: 20 }, (_, i) => {
  const client = mockClients[(i + 5) % mockClients.length]
  const invoice = mockInvoiceRecords[(i + 5) % mockInvoiceRecords.length]
  const method = paymentMethodPool[i % paymentMethodPool.length]
  paymentDateCursor = addDays(paymentDateCursor, -5)
  const amount = 25000 + ((i * 8311) % 180000)
  return {
    transactionId: `PAY-2026-${String(13 + i).padStart(4, '0')}`,
    paymentDate: formatMockDate(paymentDateCursor),
    client: client.name,
    invoiceNo: invoice.invoiceNo,
    amount,
    method,
    referenceNo: referenceNoFor(method, i * 37 + 1000),
    status: 'COMPLETED',
    notes: 'Full payment received.',
  }
})

export const mockPayments: MockPayment[] = [...handWrittenPayments, ...generatedPayments]

export const paymentMethods = paymentMethodPool

// ---------------------------------------------------------------------------
// Reports page (data/reportPage.png).
// ---------------------------------------------------------------------------

export const reportInvoiceStatusBreakdown: { label: string; count: number; pct: number; colorVar: string; badgeClass: string }[] = [
  { label: 'Paid', count: 20, pct: 42, colorVar: 'var(--color-success)', badgeClass: 'bg-success' },
  { label: 'Partially Paid', count: 8, pct: 17, colorVar: 'var(--color-info)', badgeClass: 'bg-info' },
  { label: 'Pending', count: 12, pct: 25, colorVar: 'var(--color-warning)', badgeClass: 'bg-warning' },
  { label: 'Overdue', count: 8, pct: 16, colorVar: 'var(--color-danger)', badgeClass: 'bg-danger' },
]

export const reportTotalInvoices = reportInvoiceStatusBreakdown.reduce((sum, s) => sum + s.count, 0)

export interface RevenueByClientEntry {
  client: string
  amount: number
}

export const revenueByClient: RevenueByClientEntry[] = [
  { client: 'Acme Technologies', amount: 1240000 },
  { client: 'Sunrise Pvt Ltd', amount: 620000 },
  { client: 'Global Solutions', amount: 575000 },
  { client: 'NextGen Edu Trust', amount: 480000 },
  { client: 'Techno India', amount: 310000 },
]

export interface RevenueBreakdownRow {
  name: string
  totalInvoiced: number
  totalPaid: number
  outstanding: number
}

export const topClientsByRevenue: RevenueBreakdownRow[] = [
  { name: 'Acme Technologies', totalInvoiced: 1240000, totalPaid: 1020000, outstanding: 220000 },
  { name: 'Sunrise Pvt Ltd', totalInvoiced: 620000, totalPaid: 420000, outstanding: 200000 },
  { name: 'Global Solutions', totalInvoiced: 575000, totalPaid: 475000, outstanding: 100000 },
  { name: 'NextGen Edu Trust', totalInvoiced: 480000, totalPaid: 360000, outstanding: 120000 },
  { name: 'Techno India', totalInvoiced: 310000, totalPaid: 260000, outstanding: 50000 },
]

export const topProjectsByRevenue: RevenueBreakdownRow[] = [
  { name: 'Website Development', totalInvoiced: 1420000, totalPaid: 980000, outstanding: 440000 },
  { name: 'Mobile App', totalInvoiced: 875000, totalPaid: 625000, outstanding: 250000 },
  { name: 'ERP System', totalInvoiced: 620000, totalPaid: 480000, outstanding: 140000 },
  { name: 'LMS Platform', totalInvoiced: 510000, totalPaid: 410000, outstanding: 100000 },
  { name: 'IT Support', totalInvoiced: 360000, totalPaid: 300000, outstanding: 60000 },
]


export const reportProjectOptions = Array.from(new Set(topProjectsByRevenue.map((p) => p.name)))
