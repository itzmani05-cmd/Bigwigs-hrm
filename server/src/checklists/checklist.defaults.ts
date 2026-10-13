import type { ChecklistType } from '../../generated/prisma/client';

export interface DefaultChecklistItem {
  title: string;
  description?: string;
  kind: 'MANUAL' | 'AUTO';
  autoCheckKey?: string;
  assigneeRole: string;
  dueOffsetDays?: number;
  isRequired?: boolean;
}

export const DEFAULT_TEMPLATE_NAMES: Record<ChecklistType, string> = {
  ONBOARDING: 'Standard onboarding',
  OFFBOARDING: 'Standard offboarding',
};

/** Seeded into the database the first time a template of that type is needed. */
export const DEFAULT_ITEMS: Record<ChecklistType, DefaultChecklistItem[]> = {
  ONBOARDING: [
    {
      title: 'Personal information completed',
      description: 'Date of birth, phone and address are filled in.',
      kind: 'AUTO',
      autoCheckKey: 'PERSONAL_INFO_FILLED',
      assigneeRole: 'EMPLOYEE',
      dueOffsetDays: 3,
    },
    {
      title: 'Emergency contact added',
      kind: 'AUTO',
      autoCheckKey: 'EMERGENCY_CONTACT_EXISTS',
      assigneeRole: 'EMPLOYEE',
      dueOffsetDays: 3,
    },
    {
      title: 'Identity and address documents uploaded',
      kind: 'AUTO',
      autoCheckKey: 'DOCUMENTS_UPLOADED',
      assigneeRole: 'EMPLOYEE',
      dueOffsetDays: 7,
    },
    {
      title: 'Documents verified by HR',
      kind: 'AUTO',
      autoCheckKey: 'DOCUMENTS_VERIFIED',
      assigneeRole: 'HR',
      dueOffsetDays: 10,
    },
    {
      title: 'Team and reporting manager assigned',
      kind: 'AUTO',
      autoCheckKey: 'TEAM_ASSIGNED',
      assigneeRole: 'HR',
      dueOffsetDays: 1,
    },
    {
      title: 'Salary structure assigned',
      kind: 'AUTO',
      autoCheckKey: 'SALARY_ASSIGNED',
      assigneeRole: 'HR',
      dueOffsetDays: 7,
    },
    {
      title: 'Laptop and other assets issued',
      kind: 'AUTO',
      autoCheckKey: 'ASSET_ASSIGNED',
      assigneeRole: 'IT',
      dueOffsetDays: 1,
    },
    {
      title: 'First login completed',
      kind: 'AUTO',
      autoCheckKey: 'FIRST_LOGIN',
      assigneeRole: 'EMPLOYEE',
      dueOffsetDays: 2,
    },
    {
      title: 'Company policies acknowledged',
      kind: 'MANUAL',
      assigneeRole: 'EMPLOYEE',
      dueOffsetDays: 7,
    },
    {
      title: 'Introduction with team and buddy',
      kind: 'MANUAL',
      assigneeRole: 'MANAGER',
      dueOffsetDays: 3,
      isRequired: false,
    },
  ],
  // Offsets are days from the last working day; the access item stays last.
  OFFBOARDING: [
    {
      title: 'Knowledge transfer and handover completed',
      kind: 'MANUAL',
      assigneeRole: 'MANAGER',
      dueOffsetDays: -7,
    },
    {
      title: 'Open tasks reassigned',
      description: 'No unfinished tasks are still assigned to the employee.',
      kind: 'AUTO',
      autoCheckKey: 'OPEN_TASKS_REASSIGNED',
      assigneeRole: 'MANAGER',
      dueOffsetDays: -2,
    },
    {
      title: 'Teams and projects handed over',
      description: 'They no longer lead a team or own an active project.',
      kind: 'AUTO',
      autoCheckKey: 'LEADERSHIP_HANDED_OVER',
      assigneeRole: 'MANAGER',
      dueOffsetDays: -2,
    },
    {
      title: 'Pending leave requests resolved',
      kind: 'AUTO',
      autoCheckKey: 'NO_PENDING_LEAVE',
      assigneeRole: 'HR',
      dueOffsetDays: -2,
    },
    {
      title: 'Exit interview held',
      kind: 'MANUAL',
      assigneeRole: 'HR',
      dueOffsetDays: -3,
      isRequired: false,
    },
    {
      title: 'Assets returned',
      description: 'Laptop and every other issued asset is back with IT.',
      kind: 'AUTO',
      autoCheckKey: 'ASSETS_RETURNED',
      assigneeRole: 'IT',
      dueOffsetDays: 0,
    },
    {
      title: 'Loans and advances cleared',
      kind: 'MANUAL',
      assigneeRole: 'FINANCE',
      dueOffsetDays: -1,
    },
    {
      title: 'Full and final settlement approved',
      description: 'Prepared and approved under the exit.',
      kind: 'AUTO',
      autoCheckKey: 'SETTLEMENT_APPROVED',
      assigneeRole: 'FINANCE',
      dueOffsetDays: 5,
    },
    {
      title: 'Relieving and experience letters issued',
      description: 'Issued from the exit once access has been revoked.',
      kind: 'AUTO',
      autoCheckKey: 'LETTERS_ISSUED',
      assigneeRole: 'HR',
      dueOffsetDays: 1,
    },
    {
      title: 'System access revoked',
      description: 'Login disabled, sessions ended and memberships removed.',
      kind: 'AUTO',
      autoCheckKey: 'ACCESS_REVOKED',
      assigneeRole: 'HR',
      dueOffsetDays: 0,
    },
  ],
};

/** Plain-language names for the system checks, shown in the template editor. */
export const AUTO_CHECK_LABELS: Record<string, string> = {
  PERSONAL_INFO_FILLED: 'Personal information is filled in',
  EMERGENCY_CONTACT_EXISTS: 'An emergency contact exists',
  DOCUMENTS_UPLOADED: 'Documents are uploaded',
  DOCUMENTS_VERIFIED: 'All documents are verified',
  TEAM_ASSIGNED: 'Has a team and reporting manager',
  SALARY_ASSIGNED: 'Has an active salary',
  ASSET_ASSIGNED: 'Has an asset assigned',
  FIRST_LOGIN: 'Has logged in',
  LEADERSHIP_HANDED_OVER: 'Leads no team or active project',
  OPEN_TASKS_REASSIGNED: 'Has no unfinished tasks',
  NO_PENDING_LEAVE: 'Has no pending leave requests',
  ASSETS_RETURNED: 'Has returned every asset',
  SETTLEMENT_APPROVED: 'Settlement is approved',
  LETTERS_ISSUED: 'Both exit letters are issued',
  ACCESS_REVOKED: 'System access is revoked',
};
