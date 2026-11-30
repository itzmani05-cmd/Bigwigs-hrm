import type { Prisma } from '../../generated/prisma/client';

export const DEFAULT_EMPLOYEE_ROLE = 'Employee';

/**
 * Roles anyone who can create employees (HR, Admin) may grant while
 * onboarding. Anything else (Admin, HR, custom roles) is an elevated grant
 * and needs `user-roles:assign`; Super Admin additionally needs
 * `roles:create`, which only Super Admin holds.
 */
const ONBOARDING_ROLES = [
  DEFAULT_EMPLOYEE_ROLE,
  'Team Leader',
  'Project Manager',
];

export const canGrantRole = (roleName: string, actorKeys: Set<string>) => {
  if (ONBOARDING_ROLES.includes(roleName)) return true;
  if (roleName === 'Super Admin') return actorKeys.has('roles:create');
  return actorKeys.has('user-roles:assign');
};

/** Gives a new joiner this year's default leave for every active leave type. */
export const grantDefaultLeave = async (
  tx: Prisma.TransactionClient,
  employeeId: string,
) => {
  const leaveTypes = await tx.leaveType.findMany({
    where: { isActive: true, defaultDaysPerYear: { gt: 0 } },
  });
  if (leaveTypes.length === 0) return;
  await tx.leaveBalance.createMany({
    data: leaveTypes.map((leaveType) => ({
      employeeId,
      leaveTypeId: leaveType.id,
      year: new Date().getFullYear(),
      allocatedDays: leaveType.defaultDaysPerYear,
      remainingDays: leaveType.defaultDaysPerYear,
    })),
    skipDuplicates: true,
  });
};
