import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const permissionCatalog: Array<{
  module: string;
  action: string;
  description: string;
}> = [
  { module: 'holidays', action: 'read', description: 'View holidays' },
  { module: 'holidays', action: 'create', description: 'Create holidays' },
  { module: 'holidays', action: 'update', description: 'Update holidays' },
  { module: 'holidays', action: 'delete', description: 'Delete holidays' },

  {
    module: 'user-roles',
    action: 'assign',
    description: 'Assign a role to a user',
  },
  {
    module: 'user-roles',
    action: 'remove',
    description: 'Remove a role from a user',
  },

  { module: 'teams', action: 'read', description: 'View teams' },
  { module: 'teams', action: 'create', description: 'Create teams' },
  { module: 'teams', action: 'update', description: 'Update teams' },
  { module: 'teams', action: 'delete', description: 'Delete teams' },
  {
    module: 'teams',
    action: 'manage-members',
    description: 'Add or remove team members',
  },

  { module: 'events', action: 'read', description: 'View company events' },
  { module: 'events', action: 'create', description: 'Create company events' },
  { module: 'events', action: 'update', description: 'Update company events' },
  { module: 'events', action: 'delete', description: 'Delete company events' },
  {
    module: 'events',
    action: 'manage-attendees',
    description: 'Add or remove event attendees',
  },

  {
    module: 'permissions',
    action: 'read',
    description: 'View the permission catalog',
  },

  { module: 'roles', action: 'read', description: 'View roles' },
  { module: 'roles', action: 'create', description: 'Create roles' },
  { module: 'roles', action: 'update', description: 'Update roles' },
  { module: 'roles', action: 'delete', description: 'Delete roles' },

  { module: 'shifts', action: 'read', description: 'View shifts' },
  { module: 'shifts', action: 'create', description: 'Create shifts' },
  { module: 'shifts', action: 'update', description: 'Update shifts' },
  { module: 'shifts', action: 'delete', description: 'Delete shifts' },

  { module: 'departments', action: 'read', description: 'View departments' },
  {
    module: 'departments',
    action: 'create',
    description: 'Create departments',
  },
  {
    module: 'departments',
    action: 'update',
    description: 'Update departments',
  },
  {
    module: 'departments',
    action: 'delete',
    description: 'Delete departments',
  },

  { module: 'audit-logs', action: 'read', description: 'View audit logs' },

  {
    module: 'calendar',
    action: 'read',
    description: 'View the combined calendar',
  },

  {
    module: 'policies',
    action: 'read',
    description: 'View and download company policy documents',
  },
  {
    module: 'policies',
    action: 'manage',
    description:
      'Upload, edit, replace and delete company policy documents (leave, overtime, shift...)',
  },

  {
    module: 'employee-bank-details',
    action: 'read',
    description: 'View employee bank details (account number masked)',
  },
  {
    module: 'employee-bank-details',
    action: 'update',
    description: 'Request a change to bank details',
  },
  {
    module: 'employee-bank-details',
    action: 'approve',
    description: 'Approve or reject bank detail changes',
  },
  {
    module: 'employee-documents',
    action: 'read',
    description: 'View employee documents',
  },
  {
    module: 'employee-documents',
    action: 'create',
    description: 'Upload employee documents',
  },
  {
    module: 'employee-documents',
    action: 'verify',
    description: 'Verify employee documents',
  },
  {
    module: 'employee-documents',
    action: 'delete',
    description: 'Delete employee documents',
  },

  { module: 'designations', action: 'read', description: 'View designations' },
  {
    module: 'designations',
    action: 'create',
    description: 'Create designations',
  },
  {
    module: 'designations',
    action: 'update',
    description: 'Update designations',
  },
  {
    module: 'designations',
    action: 'delete',
    description: 'Delete designations',
  },

  { module: 'employees', action: 'read', description: 'View employees' },
  { module: 'employees', action: 'create', description: 'Create employees' },
  { module: 'employees', action: 'update', description: 'Update employees' },
  {
    module: 'employees',
    action: 'activate',
    description: 'Activate an employee',
  },
  {
    module: 'employees',
    action: 'deactivate',
    description: 'Deactivate an employee',
  },

  {
    module: 'employee-emergency-contacts',
    action: 'read',
    description: 'View emergency contacts',
  },
  {
    module: 'employee-emergency-contacts',
    action: 'create',
    description: 'Add emergency contacts',
  },
  {
    module: 'employee-emergency-contacts',
    action: 'update',
    description: 'Update emergency contacts',
  },
  {
    module: 'employee-emergency-contacts',
    action: 'delete',
    description: 'Delete emergency contacts',
  },

  { module: 'leave-types', action: 'read', description: 'View leave types' },
  {
    module: 'leave-types',
    action: 'create',
    description: 'Create leave types',
  },
  {
    module: 'leave-types',
    action: 'update',
    description: 'Update leave types',
  },
  {
    module: 'leave-types',
    action: 'delete',
    description: 'Delete leave types',
  },

  {
    module: 'employee-personal-info',
    action: 'read',
    description: 'View personal information',
  },
  {
    module: 'employee-personal-info',
    action: 'update',
    description: 'Update personal information',
  },

  {
    module: 'leave-balances',
    action: 'read',
    description: 'View leave balances',
  },
  {
    module: 'leave-balances',
    action: 'create',
    description: 'Create leave balances',
  },
  {
    module: 'leave-balances',
    action: 'update',
    description: 'Adjust leave balances',
  },

  {
    module: 'leave-requests',
    action: 'apply',
    description: 'Apply for and view own leave',
  },
  {
    module: 'leave-requests',
    action: 'read',
    description: 'View any leave request',
  },
  {
    module: 'leave-requests',
    action: 'approve',
    description: 'Approve, reject or send back leave',
  },
  {
    module: 'leave-requests',
    action: 'cancel',
    description: 'Cancel a leave request',
  },

  {
    module: 'projects',
    action: 'read',
    description: 'View projects you belong to',
  },
  {
    module: 'projects',
    action: 'read-all',
    description: 'View every project regardless of membership',
  },
  { module: 'projects', action: 'create', description: 'Create projects' },
  {
    module: 'projects',
    action: 'update',
    description: 'Update project details',
  },
  { module: 'projects', action: 'delete', description: 'Delete projects' },

  {
    module: 'project-members',
    action: 'read',
    description: 'View project members',
  },
  {
    module: 'project-members',
    action: 'manage',
    description: 'Add, remove or change the role of project members',
  },

  { module: 'board-groups', action: 'read', description: 'View board groups' },
  {
    module: 'board-groups',
    action: 'manage',
    description: 'Create, rename, reorder or delete board groups',
  },

  { module: 'tasks', action: 'read', description: 'View tasks' },
  { module: 'tasks', action: 'create', description: 'Create tasks' },
  {
    module: 'tasks',
    action: 'update',
    description: 'Update, move or reorder tasks',
  },
  { module: 'tasks', action: 'delete', description: 'Delete tasks' },

  {
    module: 'task-assignees',
    action: 'read',
    description: 'View task assignees',
  },
  {
    module: 'task-assignees',
    action: 'manage',
    description: 'Assign or remove task assignees',
  },

  {
    module: 'task-comments',
    action: 'read',
    description: 'View task comments',
  },
  {
    module: 'task-comments',
    action: 'create',
    description: 'Add and edit or delete your own task comments',
  },
  {
    module: 'task-comments',
    action: 'moderate',
    description: 'Edit or delete any task comment',
  },

  {
    module: 'task-attachments',
    action: 'read',
    description: 'View and download task attachments',
  },
  {
    module: 'task-attachments',
    action: 'create',
    description: 'Upload task attachments',
  },
  {
    module: 'task-attachments',
    action: 'delete',
    description: 'Delete any task attachment',
  },

  {
    module: 'attendance',
    action: 'read',
    description: 'View your own attendance',
  },
  {
    module: 'attendance',
    action: 'read-all',
    description: "View any employee's attendance",
  },
  {
    module: 'attendance',
    action: 'check-in',
    description: 'Check in for the day',
  },
  {
    module: 'attendance',
    action: 'check-out',
    description: 'Check out for the day',
  },
  {
    module: 'attendance',
    action: 'correct',
    description: "Correct any employee's attendance record",
  },

  {
    module: 'work-sessions',
    action: 'read',
    description: 'View your own work sessions',
  },
  {
    module: 'work-sessions',
    action: 'read-all',
    description: "View any employee's work sessions",
  },
  {
    module: 'work-sessions',
    action: 'manage',
    description: 'Start, update and end your own work sessions',
  },

  {
    module: 'activity',
    action: 'read',
    description: 'Report and view your own real-time activity and presence',
  },
  {
    module: 'activity',
    action: 'read-all',
    description: "View any user's real-time activity and presence",
  },

  {
    module: 'payroll-reports',
    action: 'read',
    description:
      'View your own payroll reports (payslip, salary summary, PF/ESI/PT, TDS, CTC, leave/LOP)',
  },
  {
    module: 'payroll-reports',
    action: 'read-all',
    description:
      'View organization-wide payroll reports for any employee (register, department payroll, bank transfer file, statutory filings, summary)',
  },
  {
    module: 'payroll',
    action: 'read',
    description: 'View payroll runs, employee salaries, salary setup',
  },
  {
    module: 'payroll',
    action: 'manage',
    description:
      'Manage salary components, structures, statutory rules and employee salaries',
  },
  {
    module: 'payroll',
    action: 'process',
    description: 'Create, calculate, adjust and cancel payroll runs',
  },
  {
    module: 'payroll',
    action: 'approve',
    description: 'Approve, finalize and pay payroll runs, and publish payslips',
  },

  { module: 'clients', action: 'read', description: 'View billing clients' },
  {
    module: 'clients',
    action: 'create',
    description: 'Create billing clients',
  },
  {
    module: 'clients',
    action: 'update',
    description: 'Update billing clients',
  },
  {
    module: 'clients',
    action: 'delete',
    description: 'Delete clients that have no invoices or payments',
  },
  {
    module: 'client-industries',
    action: 'manage',
    description: 'Create, update and delete client industries',
  },

  {
    module: 'invoices',
    action: 'read',
    description: 'View invoices and download invoice PDFs',
  },
  { module: 'invoices', action: 'create', description: 'Create invoices' },
  { module: 'invoices', action: 'update', description: 'Edit invoices' },
  {
    module: 'invoices',
    action: 'delete',
    description: 'Delete draft invoices',
  },
  {
    module: 'invoices',
    action: 'send',
    description: 'Issue (send) invoices to clients',
  },
  {
    module: 'invoices',
    action: 'cancel',
    description: 'Cancel issued invoices',
  },

  { module: 'payments', action: 'read', description: 'View client payments' },
  {
    module: 'payments',
    action: 'create',
    description: 'Record client payments against invoices',
  },
  {
    module: 'payments',
    action: 'update',
    description: 'Edit, clear, fail or reverse client payments',
  },
  {
    module: 'payments',
    action: 'delete',
    description: 'Delete pending or failed client payments',
  },

  {
    module: 'billing-reports',
    action: 'read',
    description: 'View invoice & billing reports and the billing overview',
  },

  {
    module: 'assets',
    action: 'read',
    description: 'View the company asset register',
  },
  {
    module: 'assets',
    action: 'create',
    description: 'Add assets to the register',
  },
  {
    module: 'assets',
    action: 'update',
    description: 'Edit assets and manage their documents',
  },
  {
    module: 'assets',
    action: 'delete',
    description: 'Delete assets that have no history',
  },
  {
    module: 'assets',
    action: 'assign',
    description: 'Assign assets to employees and take them back',
  },
  {
    module: 'assets',
    action: 'maintain',
    description: 'Send assets for repair and close repair jobs',
  },
  {
    module: 'assets',
    action: 'retire',
    description: 'Retire and restore assets',
  },
  {
    module: 'asset-setup',
    action: 'manage',
    description: 'Manage asset categories, locations and vendors',
  },
  {
    module: 'asset-requests',
    action: 'review',
    description: 'Approve or reject employee asset requests',
  },
  {
    module: 'my-assets',
    action: 'read',
    description: 'View the assets assigned to you',
  },
  {
    module: 'my-assets',
    action: 'request',
    description:
      'Request assets, report issues and ask for returns or replacements',
  },

  {
    module: 'checklists',
    action: 'read',
    description: 'View onboarding and offboarding checklists',
  },
  {
    module: 'checklists',
    action: 'update',
    description: 'Complete, skip or block checklist items',
  },
  {
    module: 'checklists',
    action: 'manage',
    description: 'Start checklists for employees',
  },

  {
    module: 'exit',
    action: 'submit',
    description: 'Submit, view and withdraw your own resignation',
  },
  {
    module: 'exit',
    action: 'manage',
    description: 'Approve exits, run offboarding and revoke access',
  },

  {
    module: 'chat',
    action: 'read',
    description: 'Read company and project chat',
  },
  {
    module: 'chat',
    action: 'post',
    description: 'Post and edit your own chat messages',
  },
  {
    module: 'chat',
    action: 'moderate',
    description: 'Delete any message in company and project chat',
  },

  {
    module: 'audit-flags',
    action: 'read',
    description: 'View attendance audit flags',
  },
  {
    module: 'audit-flags',
    action: 'manage',
    description:
      'Review, assign, resolve and dismiss audit flags and run scans',
  },
];

// Invoice & Billing is company finance: Super Admin (via '*') and Admin only.
const billingPermissions = permissionCatalog
  .filter((entry) =>
    [
      'clients',
      'client-industries',
      'invoices',
      'payments',
      'billing-reports',
    ].includes(entry.module),
  )
  .map((entry) => `${entry.module}:${entry.action}`);

// Running the asset register sits with Admin and HR; everyone else only
// sees and requests their own assets.
const assetManagerPermissions = permissionCatalog
  .filter((entry) =>
    ['assets', 'asset-setup', 'asset-requests'].includes(entry.module),
  )
  .map((entry) => `${entry.module}:${entry.action}`);

const selfServiceAssetPermissions = ['my-assets:read', 'my-assets:request'];

const chatPermissions = ['chat:read', 'chat:post'];

// What anyone needs to fill in their own details; the API limits it to their own record.
const selfServiceProfilePermissions = [
  'employee-personal-info:read',
  'employee-personal-info:update',
  'employee-emergency-contacts:read',
  'employee-emergency-contacts:create',
  'employee-emergency-contacts:update',
  'employee-emergency-contacts:delete',
  'employee-bank-details:read',
  'employee-bank-details:update',
  'employee-documents:read',
  'employee-documents:create',
];

const checklistPermissions = [
  'checklists:read',
  'checklists:update',
  'checklists:manage',
];

const rolePermissionMap: Record<
  string,
  { description: string; permissions: string[] | '*' }
> = {
  'Super Admin': {
    description:
      'Full system configuration, users, permissions, reports and company control',
    permissions: '*',
  },
  Admin: {
    description: 'Operational management and approved administrative functions',
    permissions: [
      'exit:submit',
      ...checklistPermissions,
      'exit:manage',
      'employees:read',
      'employees:create',
      'employees:update',
      'employees:activate',
      'employees:deactivate',
      'employee-personal-info:read',
      'employee-personal-info:update',
      'employee-emergency-contacts:read',
      'employee-emergency-contacts:create',
      'employee-emergency-contacts:update',
      'employee-emergency-contacts:delete',
      'employee-bank-details:read',
      'employee-bank-details:update',
      'employee-bank-details:approve',
      'employee-documents:read',
      'employee-documents:create',
      'employee-documents:verify',
      'employee-documents:delete',
      'departments:read',
      'departments:create',
      'departments:update',
      'departments:delete',
      'designations:read',
      'designations:create',
      'designations:update',
      'designations:delete',
      'teams:read',
      'teams:create',
      'teams:update',
      'teams:delete',
      'teams:manage-members',
      'shifts:read',
      'shifts:create',
      'shifts:update',
      'shifts:delete',
      'leave-types:read',
      'leave-types:create',
      'leave-types:update',
      'leave-types:delete',
      'leave-balances:read',
      'leave-balances:create',
      'leave-balances:update',
      'leave-requests:apply',
      'leave-requests:read',
      'leave-requests:approve',
      'leave-requests:cancel',
      'holidays:read',
      'holidays:create',
      'holidays:update',
      'holidays:delete',
      'events:read',
      'events:create',
      'events:update',
      'events:delete',
      'events:manage-attendees',
      'calendar:read',
      'policies:read',
      'policies:manage',
      'user-roles:assign',
      'user-roles:remove',
      'audit-logs:read',
      'projects:read',
      'projects:read-all',
      'projects:create',
      'projects:update',
      'projects:delete',
      'project-members:read',
      'project-members:manage',
      'board-groups:read',
      'board-groups:manage',
      'tasks:read',
      'tasks:create',
      'tasks:update',
      'tasks:delete',
      'task-assignees:read',
      'task-assignees:manage',
      'task-comments:read',
      'task-comments:create',
      'task-comments:moderate',
      'task-attachments:read',
      'task-attachments:create',
      'task-attachments:delete',
      'attendance:read',
      'attendance:read-all',
      'attendance:check-in',
      'attendance:check-out',
      'attendance:correct',
      'work-sessions:read',
      'work-sessions:read-all',
      'work-sessions:manage',
      'activity:read',
      'activity:read-all',
      ...billingPermissions,
      ...assetManagerPermissions,
      'chat:moderate',
      'audit-flags:read',
      'audit-flags:manage',
      ...selfServiceAssetPermissions,
      ...chatPermissions,
    ],
  },
  HR: {
    description: 'Employees, attendance, leave, holidays, salary and payroll',
    permissions: [
      'exit:submit',
      ...checklistPermissions,
      'exit:manage',
      'employees:read',
      'employees:create',
      'employees:update',
      'employees:activate',
      'employees:deactivate',
      'employee-personal-info:read',
      'employee-personal-info:update',
      'employee-emergency-contacts:read',
      'employee-emergency-contacts:create',
      'employee-emergency-contacts:update',
      'employee-emergency-contacts:delete',
      'employee-bank-details:read',
      'employee-bank-details:update',
      'employee-bank-details:approve',
      'employee-documents:read',
      'employee-documents:create',
      'employee-documents:verify',
      'employee-documents:delete',
      'departments:read',
      'designations:read',
      'shifts:read',
      'shifts:update',
      'teams:read',
      'leave-types:read',
      'leave-types:create',
      'leave-types:update',
      'leave-types:delete',
      'leave-balances:read',
      'leave-balances:create',
      'leave-balances:update',
      'leave-requests:apply',
      'leave-requests:read',
      'leave-requests:approve',
      'leave-requests:cancel',
      'holidays:read',
      'holidays:create',
      'holidays:update',
      'holidays:delete',
      'calendar:read',
      'policies:read',
      'policies:manage',
      'attendance:read',
      'attendance:read-all',
      'attendance:check-in',
      'attendance:check-out',
      'attendance:correct',
      'work-sessions:read',
      'work-sessions:read-all',
      'work-sessions:manage',
      'activity:read',
      'activity:read-all',
      'payroll-reports:read',
      'payroll-reports:read-all',
      'payroll:read',
      'payroll:manage',
      'payroll:process',
      'payroll:approve',
      ...assetManagerPermissions,
      'chat:moderate',
      'audit-flags:read',
      'audit-flags:manage',
      ...selfServiceAssetPermissions,
      ...chatPermissions,
    ],
  },
  'Project Manager': {
    description: 'Projects, project teams, targets and project progress',
    permissions: [
      ...selfServiceProfilePermissions,
      'exit:submit',
      'employees:read',
      'teams:read',
      'teams:update',
      'teams:manage-members',
      'leave-requests:read',
      'leave-requests:approve',
      'leave-balances:read',
      'calendar:read',
      'policies:read',
      'holidays:read',
      'events:read',
      'projects:read',
      'projects:create',
      'projects:update',
      'projects:delete',
      'project-members:read',
      'project-members:manage',
      'board-groups:read',
      'board-groups:manage',
      'tasks:read',
      'tasks:create',
      'tasks:update',
      'tasks:delete',
      'task-assignees:read',
      'task-assignees:manage',
      'task-comments:read',
      'task-comments:create',
      'task-comments:moderate',
      'task-attachments:read',
      'task-attachments:create',
      'task-attachments:delete',
      'attendance:read',
      'attendance:check-in',
      'attendance:check-out',
      'work-sessions:read',
      'work-sessions:manage',
      'activity:read',
      ...selfServiceAssetPermissions,
      ...chatPermissions,
    ],
  },
  'Team Leader': {
    description: 'Team members, task allocation, targets and daily performance',
    permissions: [
      ...selfServiceProfilePermissions,
      'exit:submit',
      'employees:read',
      'teams:read',
      'teams:manage-members',
      'leave-requests:read',
      'leave-requests:approve',
      'calendar:read',
      'policies:read',
      'holidays:read',
      'projects:read',
      'project-members:read',
      'board-groups:read',
      'tasks:read',
      'tasks:create',
      'tasks:update',
      'task-assignees:read',
      'task-assignees:manage',
      'task-comments:read',
      'task-comments:create',
      'task-attachments:read',
      'task-attachments:create',
      'attendance:read',
      'attendance:check-in',
      'attendance:check-out',
      'work-sessions:read',
      'work-sessions:manage',
      'activity:read',
      ...selfServiceAssetPermissions,
      ...chatPermissions,
    ],
  },
  Employee: {
    description:
      'Personal dashboard, assigned work, attendance, leave and payslips',
    permissions: [
      'exit:submit',
      'employee-personal-info:read',
      'employee-personal-info:update',
      'employee-emergency-contacts:read',
      'employee-emergency-contacts:create',
      'employee-emergency-contacts:update',
      'employee-emergency-contacts:delete',
      'employee-bank-details:read',
      'employee-bank-details:update',
      'employee-documents:read',
      'employee-documents:create',
      'leave-types:read',
      'leave-balances:read',
      'leave-requests:apply',
      'leave-requests:cancel',
      'holidays:read',
      'events:read',
      'calendar:read',
      'policies:read',
      'projects:read',
      'project-members:read',
      'board-groups:read',
      'tasks:read',
      'tasks:update',
      'task-assignees:read',
      'task-comments:read',
      'task-comments:create',
      'task-attachments:read',
      'task-attachments:create',
      'attendance:read',
      'attendance:check-in',
      'attendance:check-out',
      'work-sessions:read',
      'work-sessions:manage',
      'activity:read',
      'payroll-reports:read',
      ...selfServiceAssetPermissions,
      ...chatPermissions,
    ],
  },
};

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  const permissions = await Promise.all(
    permissionCatalog.map((entry) =>
      prisma.permission.upsert({
        where: { name: `${entry.module}:${entry.action}` },
        update: { description: entry.description },
        create: {
          name: `${entry.module}:${entry.action}`,
          module: entry.module,
          action: entry.action,
          description: entry.description,
        },
      }),
    ),
  );
  console.log(`Seeded ${permissions.length} permissions`);

  const permissionsByName = new Map(
    permissions.map((permission) => [permission.name, permission]),
  );

  for (const [roleName, config] of Object.entries(rolePermissionMap)) {
    const role = await prisma.role.upsert({
      where: { name: roleName },
      update: { description: config.description },
      create: { name: roleName, description: config.description },
    });

    const permissionIds =
      config.permissions === '*'
        ? permissions.map((permission) => permission.id)
        : config.permissions.map((name) => {
            const permission = permissionsByName.get(name);
            if (!permission) {
              throw new Error(
                `Unknown permission "${name}" referenced by role "${roleName}"`,
              );
            }
            return permission.id;
          });

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({
        roleId: role.id,
        permissionId,
      })),
    });
    console.log(
      `Seeded role: ${roleName} (${permissionIds.length} permissions)`,
    );
  }

  const clientIndustries: Array<{ name: string; label: string }> = [
    { name: 'IT Services', label: 'IT Services & Consulting' },
    { name: 'Software', label: 'Software Products' },
    { name: 'Education', label: 'Education & E-Learning' },
    { name: 'Healthcare', label: 'Healthcare & Life Sciences' },
    { name: 'Manufacturing', label: 'Manufacturing' },
    { name: 'Retail', label: 'Retail & E-Commerce' },
    { name: 'Finance', label: 'Banking, Finance & Insurance' },
    { name: 'Real Estate', label: 'Real Estate & Construction' },
    { name: 'Logistics', label: 'Logistics & Supply Chain' },
    { name: 'Media', label: 'Media & Entertainment' },
    { name: 'Non-Profit', label: 'Non-Profit & NGO' },
    { name: 'Other', label: 'Other' },
  ];
  for (const industry of clientIndustries) {
    // Only create: an admin may have relabelled or deactivated a default.
    await prisma.clientIndustry.upsert({
      where: { name: industry.name },
      update: {},
      create: industry,
    });
  }
  console.log(`Seeded ${clientIndustries.length} client industries`);

  const assetCategories: Array<{ name: string; code: string }> = [
    { name: 'Laptop', code: 'LAP' },
    { name: 'Monitor', code: 'MON' },
    { name: 'Keyboard', code: 'KBD' },
    { name: 'Mouse', code: 'MSE' },
    { name: 'Mobile', code: 'PHN' },
    { name: 'Printer', code: 'PRN' },
    { name: 'Chair', code: 'CHR' },
    { name: 'Table', code: 'TBL' },
    { name: 'Desk', code: 'DSK' },
    { name: 'Cabinet', code: 'CAB' },
  ];
  for (const category of assetCategories) {
    // Only create: an admin may have renamed or deactivated a default.
    await prisma.assetCategory.upsert({
      where: { code: category.code },
      update: {},
      create: category,
    });
  }
  console.log(`Seeded ${assetCategories.length} asset categories`);

  const seedEmployee = await prisma.employee.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (!seedEmployee) {
    console.log('Skipped Phase 2 sample project seed — no employees exist yet');
  } else {
    const project = await prisma.project.upsert({
      where: { projectCode: 'HRM-PD' },
      update: {},
      create: {
        name: 'HRM Product Development',
        description: 'Build and ship the BigWigsHRM product across all phases.',
        projectCode: 'HRM-PD',
        status: 'ACTIVE',
        priority: 'HIGH',
        startDate: new Date(),
        ownerId: seedEmployee.id,
        createdBy: seedEmployee.userId,
        updatedBy: seedEmployee.userId,
      },
    });

    const existingMembership = await prisma.projectMember.findFirst({
      where: {
        projectId: project.id,
        employeeId: seedEmployee.id,
        isActive: true,
      },
    });
    if (!existingMembership) {
      await prisma.projectMember.create({
        data: {
          projectId: project.id,
          employeeId: seedEmployee.id,
          role: 'OWNER',
          joinedAt: new Date(),
        },
      });
    }

    const defaultGroups = [
      { name: 'To Do', position: 0, isDone: false },
      { name: 'In Progress', position: 1, isDone: false },
      { name: 'Review', position: 2, isDone: false },
      { name: 'Done', position: 3, isDone: true },
    ];

    const developmentTasks = [
      'Implement employee dashboard',
      'Build project module',
      'Configure email notifications',
      'Test authentication',
    ];

    for (const [index, name] of [
      'Development',
      'Design',
      'Marketing',
    ].entries()) {
      const existingBoard = await prisma.board.findFirst({
        where: { projectId: project.id, name },
      });
      if (existingBoard) {
        continue;
      }

      const board = await prisma.board.create({
        data: {
          projectId: project.id,
          name,
          position: index,
          createdBy: seedEmployee.userId,
        },
      });

      const groups = await Promise.all(
        defaultGroups.map((group) =>
          prisma.boardGroup.create({ data: { ...group, boardId: board.id } }),
        ),
      );

      if (name === 'Development') {
        const todoGroup = groups[0];
        await Promise.all(
          developmentTasks.map((title, taskIndex) =>
            prisma.task.create({
              data: {
                projectId: project.id,
                boardId: board.id,
                groupId: todoGroup.id,
                title,
                priority: 'MEDIUM',
                position: taskIndex,
                createdBy: seedEmployee.userId,
              },
            }),
          ),
        );
      }
    }

    console.log(
      `Seeded sample project "${project.name}" with boards and tasks`,
    );
  }

  await prisma.$disconnect();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
