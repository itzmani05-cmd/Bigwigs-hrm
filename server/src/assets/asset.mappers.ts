import { Prisma } from '../../generated/prisma/client';
import {
  dateOrNull,
  EMPLOYEE_SUMMARY_SELECT,
  ID_NAME,
  moneyOrNull,
  toEmployeeSummary,
} from './asset.util';

export const OPEN_MAINTENANCE = ['REPORTED', 'IN_PROGRESS'] as const;

export const ASSET_INCLUDE = {
  category: { select: { id: true, name: true, code: true } },
  currentLocation: ID_NAME,
  purchaseVendor: ID_NAME,
  assignments: {
    where: { isActive: true },
    take: 1,
    include: {
      employee: { select: EMPLOYEE_SUMMARY_SELECT },
      location: ID_NAME,
    },
  },
  maintenances: {
    where: { status: { in: [...OPEN_MAINTENANCE] } },
    orderBy: { reportedAt: 'desc' },
    take: 1,
    include: { vendor: ID_NAME },
  },
} satisfies Prisma.AssetInclude;

export type AssetRow = Prisma.AssetGetPayload<{
  include: typeof ASSET_INCLUDE;
}>;

export const HISTORY_AUDIT_ACTIONS = ['ASSET_RETIRED', 'ASSET_RESTORED'];

export interface HistoryEvent {
  type: string;
  label: string;
  timestamp: Date;
  detail?: string | null;
}

export type HistoryAssignment = Prisma.AssetAssignmentGetPayload<{
  include: { employee: { select: typeof EMPLOYEE_SUMMARY_SELECT } };
}>;
export type HistoryMaintenance = Prisma.AssetMaintenanceGetPayload<{
  include: { vendor: typeof ID_NAME };
}>;

/** Newest first: creation, hand-overs, repairs, retire/restore. */
export function buildHistory(
  asset: Pick<AssetRow, 'createdAt'>,
  assignments: HistoryAssignment[],
  maintenances: HistoryMaintenance[],
  audits: { action: string; createdAt: Date }[],
): HistoryEvent[] {
  const events: HistoryEvent[] = [
    {
      type: 'CREATED',
      label: 'Added to inventory',
      timestamp: asset.createdAt,
    },
  ];
  for (const assignment of assignments) {
    const name = toEmployeeSummary(assignment.employee).name;
    events.push({
      type: 'ASSIGNED',
      label: `Assigned to ${name}`,
      timestamp: assignment.assignedDate,
      detail: assignment.notes,
    });
    if (assignment.returnedDate) {
      events.push({
        type: 'RETURNED',
        label: `Returned by ${name}`,
        timestamp: assignment.returnedDate,
      });
    }
  }
  for (const job of maintenances) {
    events.push({
      type: 'MAINTENANCE',
      label: job.vendor
        ? `Sent for repair to ${job.vendor.name}`
        : 'Sent for repair',
      timestamp: job.reportedAt,
      detail: job.issueDescription,
    });
    if (job.resolvedAt && job.status === 'RESOLVED') {
      events.push({
        type: 'REPAIRED',
        label: 'Repair completed',
        timestamp: job.resolvedAt,
        detail: job.resolutionNotes,
      });
    }
  }
  for (const audit of audits) {
    events.push({
      type: audit.action === 'ASSET_RETIRED' ? 'RETIRED' : 'RESTORED',
      label: audit.action === 'ASSET_RETIRED' ? 'Retired' : 'Restored to stock',
      timestamp: audit.createdAt,
    });
  }
  return events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function toAssetResponse(asset: AssetRow) {
  const assignment = asset.assignments[0];
  const job = asset.maintenances[0];
  return {
    id: asset.id,
    assetTag: asset.assetTag,
    name: asset.name,
    category: asset.category,
    brand: asset.brand,
    model: asset.model,
    serialNumber: asset.serialNumber,
    specification: asset.specification,
    status: asset.status,
    condition: asset.condition,
    purchaseDate: dateOrNull(asset.purchaseDate),
    purchaseCost: moneyOrNull(asset.purchaseCost),
    purchaseVendor: asset.purchaseVendor,
    warrantyExpiresAt: dateOrNull(asset.warrantyExpiresAt),
    location: asset.currentLocation,
    currentAssignment: assignment
      ? {
          id: assignment.id,
          assignedDate: dateOrNull(assignment.assignedDate),
          notes: assignment.notes,
          location: assignment.location,
          employee: toEmployeeSummary(assignment.employee),
        }
      : null,
    openMaintenance: job
      ? {
          id: job.id,
          issueDescription: job.issueDescription,
          status: job.status,
          reportedAt: job.reportedAt,
          vendor: job.vendor,
        }
      : null,
    createdAt: asset.createdAt,
    updatedAt: asset.updatedAt,
  };
}
