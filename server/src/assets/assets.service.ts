import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { existsSync, unlink } from 'fs';
import { join } from 'path';
import { Prisma, type AssetStatus } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { getUploadsDir } from '../tasks/task-attachments.storage';
import {
  assertActiveRef,
  dateOrNull,
  dbDateOrToday,
  EMPLOYEE_SUMMARY_SELECT,
  ID_NAME,
  invalidTransition,
  moneyOrNull,
  nextAssetTag,
  notFound,
  optionalDbDate,
  rethrowIfDuplicate,
  toEmployeeSummary,
  type AssetDb,
} from './asset.util';
import type {
  AssignAssetDto,
  ResolveMaintenanceDto,
  ReturnAssetDto,
  StartMaintenanceDto,
} from './dto/asset-actions.dto';
import type { CreateAssetDto } from './dto/create-asset.dto';
import type { QueryAssetsDto } from './dto/query-assets.dto';
import type { UpdateAssetDto } from './dto/update-asset.dto';

const OPEN_MAINTENANCE = ['REPORTED', 'IN_PROGRESS'] as const;

const ASSET_INCLUDE = {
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

type AssetRow = Prisma.AssetGetPayload<{ include: typeof ASSET_INCLUDE }>;

const DUPLICATE_MESSAGE =
  'Another asset already uses this asset tag or serial number';

const HISTORY_AUDIT_ACTIONS = ['ASSET_RETIRED', 'ASSET_RESTORED'];

export interface HistoryEvent {
  type: string;
  label: string;
  timestamp: Date;
  detail?: string | null;
}

@Injectable()
export class AssetsService {
  constructor(private readonly prisma: PrismaService) {}

  // -------------------------------------------------------------------------
  // Register
  // -------------------------------------------------------------------------

  async list(query: QueryAssetsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const search = query.search?.trim();

    // Everything except the status tab, so each tab can show its count.
    const base: Prisma.AssetWhereInput = {
      isArchived: false,
      categoryId: query.categoryId,
      currentLocationId: query.locationId,
      AND: [
        query.departmentId
          ? {
              assignments: {
                some: {
                  isActive: true,
                  employee: { departmentId: query.departmentId },
                },
              },
            }
          : {},
        search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { assetTag: { contains: search, mode: 'insensitive' } },
                { serialNumber: { contains: search, mode: 'insensitive' } },
                { brand: { contains: search, mode: 'insensitive' } },
                { model: { contains: search, mode: 'insensitive' } },
                {
                  assignments: {
                    some: {
                      isActive: true,
                      employee: {
                        OR: [
                          {
                            firstName: {
                              contains: search,
                              mode: 'insensitive',
                            },
                          },
                          {
                            lastName: { contains: search, mode: 'insensitive' },
                          },
                          {
                            displayName: {
                              contains: search,
                              mode: 'insensitive',
                            },
                          },
                          {
                            employeeCode: {
                              contains: search,
                              mode: 'insensitive',
                            },
                          },
                        ],
                      },
                    },
                  },
                },
              ],
            }
          : {},
      ],
    };
    const where: Prisma.AssetWhereInput = { ...base, status: query.status };

    const [assets, total, filteredByStatus, allByStatus] =
      await this.prisma.$transaction([
        this.prisma.asset.findMany({
          where,
          include: ASSET_INCLUDE,
          orderBy: { [query.sortBy ?? 'createdAt']: query.sortOrder ?? 'desc' },
          skip: (page - 1) * limit,
          take: limit,
        }),
        this.prisma.asset.count({ where }),
        this.prisma.asset.groupBy({
          by: ['status'],
          where: base,
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.asset.groupBy({
          by: ['status'],
          where: { isArchived: false },
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
      ]);

    const countsOf = (rows: typeof allByStatus) => {
      const counts: Record<AssetStatus | 'ALL', number> = {
        ALL: 0,
        IN_STOCK: 0,
        ASSIGNED: 0,
        UNDER_MAINTENANCE: 0,
        RETIRED: 0,
      };
      for (const row of rows) {
        const count = (row._count as { _all: number })._all;
        counts[row.status] = count;
        counts.ALL += count;
      }
      return counts;
    };

    return {
      items: assets.map((asset) => this.toResponse(asset)),
      total,
      page,
      limit,
      statusCounts: countsOf(filteredByStatus),
      stats: countsOf(allByStatus),
    };
  }

  /** Options for the register's filters and the add/assign forms. */
  async filters() {
    const [categories, locations, vendors, departments] = await Promise.all([
      this.prisma.assetCategory.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true, code: true },
      }),
      this.prisma.assetLocation.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true },
      }),
      this.prisma.assetVendor.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true },
      }),
      this.prisma.department.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true },
      }),
    ]);
    return { categories, locations, vendors, departments };
  }

  /** Active employees an asset can be handed to, for the assign picker. */
  async assignableEmployees(search?: string) {
    const term = search?.trim();
    const employees = await this.prisma.employee.findMany({
      where: {
        employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] },
        ...(term
          ? {
              OR: [
                { firstName: { contains: term, mode: 'insensitive' } },
                { lastName: { contains: term, mode: 'insensitive' } },
                { displayName: { contains: term, mode: 'insensitive' } },
                { employeeCode: { contains: term, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: [{ firstName: 'asc' }, { lastName: 'asc' }],
      take: 25,
      select: EMPLOYEE_SUMMARY_SELECT,
    });
    return employees.map(toEmployeeSummary);
  }

  async get(id: string) {
    const asset = await this.prisma.asset.findFirst({
      where: { id, isArchived: false },
      include: {
        ...ASSET_INCLUDE,
        documents: {
          orderBy: { uploadedAt: 'desc' },
          include: { uploadedByUser: { select: { id: true, fullName: true } } },
        },
      },
    });
    if (!asset) throw notFound('Asset');

    return {
      ...this.toResponse(asset),
      history: await this.history(asset),
      documents: asset.documents.map((document) => ({
        id: document.id,
        documentType: document.documentType,
        documentName: document.documentName,
        mimeType: document.mimeType,
        fileSize: document.fileSize === null ? null : Number(document.fileSize),
        uploadedAt: document.uploadedAt,
        uploadedBy: document.uploadedByUser,
      })),
    };
  }

  async create(dto: CreateAssetDto, userId: string) {
    const category = await this.prisma.assetCategory.findUnique({
      where: { id: dto.categoryId },
      select: { isActive: true, code: true },
    });
    assertActiveRef(category, 'Category');
    await this.assertRefs(dto);

    const { assetTag, purchaseDate, warrantyExpiresAt, ...rest } = dto;
    try {
      const asset = await this.prisma.$transaction(async (tx) =>
        tx.asset.create({
          data: {
            ...rest,
            assetTag: assetTag ?? (await nextAssetTag(tx, category!.code)),
            purchaseDate: optionalDbDate(purchaseDate),
            warrantyExpiresAt: optionalDbDate(warrantyExpiresAt),
            createdBy: userId,
            updatedBy: userId,
          },
          include: ASSET_INCLUDE,
        }),
      );
      return this.toResponse(asset);
    } catch (error) {
      return rethrowIfDuplicate(error, DUPLICATE_MESSAGE);
    }
  }

  async update(id: string, dto: UpdateAssetDto, userId: string) {
    await this.findAsset(this.prisma, id);
    if (dto.categoryId) {
      const category = await this.prisma.assetCategory.findUnique({
        where: { id: dto.categoryId },
        select: { isActive: true },
      });
      assertActiveRef(category, 'Category');
    }
    await this.assertRefs(dto);

    const { purchaseDate, warrantyExpiresAt, ...rest } = dto;
    try {
      const asset = await this.prisma.asset.update({
        where: { id },
        data: {
          ...rest,
          purchaseDate: optionalDbDate(purchaseDate),
          warrantyExpiresAt: optionalDbDate(warrantyExpiresAt),
          updatedBy: userId,
        },
        include: ASSET_INCLUDE,
      });
      return this.toResponse(asset);
    } catch (error) {
      return rethrowIfDuplicate(error, DUPLICATE_MESSAGE);
    }
  }

  /**
   * Only assets that never left the store room can be deleted outright;
   * anything with assignment, maintenance, request or document history must
   * be retired so the trail survives.
   */
  async remove(id: string) {
    await this.findAsset(this.prisma, id);
    const [assignments, maintenances, requests, documents] = await Promise.all([
      this.prisma.assetAssignment.count({ where: { assetId: id } }),
      this.prisma.assetMaintenance.count({ where: { assetId: id } }),
      this.prisma.assetRequest.count({ where: { assetId: id } }),
      this.prisma.assetDocument.count({ where: { assetId: id } }),
    ]);
    if (assignments + maintenances + requests + documents > 0) {
      throw new ConflictException(
        'This asset has history. Retire it instead of deleting it.',
      );
    }
    await this.prisma.asset.delete({ where: { id } });
  }

  // -------------------------------------------------------------------------
  // Lifecycle
  // -------------------------------------------------------------------------

  async assign(id: string, dto: AssignAssetDto, userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
      select: { employmentStatus: true },
    });
    if (!employee) throw new BadRequestException('Employee not found');
    if (!['ACTIVE', 'ON_LEAVE'].includes(employee.employmentStatus)) {
      throw new BadRequestException('Assets can only go to active employees');
    }
    if (dto.locationId) await this.assertLocation(dto.locationId);

    await this.prisma.$transaction(async (tx) => {
      const asset = await this.lockAsset(tx, id);
      if (asset.status !== 'IN_STOCK') {
        throw invalidTransition(
          'Only an asset that is in stock can be assigned',
        );
      }
      await tx.assetAssignment.create({
        data: {
          assetId: id,
          employeeId: dto.employeeId,
          locationId: dto.locationId,
          assignedDate: dbDateOrToday(dto.assignedDate),
          assignedBy: userId,
          notes: dto.notes,
        },
      });
      await tx.asset.update({
        where: { id },
        data: {
          status: 'ASSIGNED',
          currentLocationId: dto.locationId ?? undefined,
          updatedBy: userId,
        },
      });
    });
    return this.get(id);
  }

  async markReturned(id: string, dto: ReturnAssetDto, userId: string) {
    await this.prisma.$transaction((tx) =>
      this.returnInTx(tx, id, dto, userId),
    );
    return this.get(id);
  }

  /** Ends the active assignment; shared with approval of RETURN requests. */
  async returnInTx(
    tx: AssetDb,
    id: string,
    dto: ReturnAssetDto,
    userId: string,
  ) {
    const asset = await this.lockAsset(tx, id);
    const assignment = await tx.assetAssignment.findFirst({
      where: { assetId: id, isActive: true },
    });
    if (!assignment) {
      throw invalidTransition('This asset is not assigned to anyone');
    }
    const returnedDate = dbDateOrToday(dto.returnedDate);
    if (returnedDate < assignment.assignedDate) {
      throw new BadRequestException(
        'The return date cannot be before the assigned date',
      );
    }
    await tx.assetAssignment.update({
      where: { id: assignment.id },
      data: {
        isActive: false,
        returnedDate,
        returnedBy: userId,
        notes: dto.notes
          ? [assignment.notes, `Returned: ${dto.notes}`]
              .filter(Boolean)
              .join('\n')
          : undefined,
      },
    });
    await tx.asset.update({
      where: { id },
      data: {
        // An asset in the repair shop stays there; it just has no holder now.
        status: asset.status === 'ASSIGNED' ? 'IN_STOCK' : undefined,
        condition: dto.condition,
        updatedBy: userId,
      },
    });
  }

  async startMaintenance(id: string, dto: StartMaintenanceDto, userId: string) {
    if (dto.vendorId) await this.assertVendor(dto.vendorId);
    await this.prisma.$transaction((tx) =>
      this.startMaintenanceInTx(tx, id, { ...dto, loggedBy: userId }),
    );
    return this.get(id);
  }

  /** Opens a repair job; shared with approval of REPORT_ISSUE requests. */
  async startMaintenanceInTx(
    tx: AssetDb,
    id: string,
    data: StartMaintenanceDto & {
      loggedBy: string;
      reportedByEmployeeId?: string;
      originRequestId?: string;
    },
  ) {
    const asset = await this.lockAsset(tx, id);
    if (asset.status !== 'IN_STOCK' && asset.status !== 'ASSIGNED') {
      throw invalidTransition(
        asset.status === 'RETIRED'
          ? 'A retired asset cannot be sent for repair'
          : 'This asset is already under maintenance',
      );
    }
    await tx.assetMaintenance.create({
      data: {
        assetId: id,
        issueDescription: data.issueDescription,
        vendorId: data.vendorId,
        status: 'IN_PROGRESS',
        reportedAt: new Date(),
        loggedBy: data.loggedBy,
        reportedByEmployeeId: data.reportedByEmployeeId,
        originRequestId: data.originRequestId,
      },
    });
    await tx.asset.update({
      where: { id },
      data: { status: 'UNDER_MAINTENANCE', updatedBy: data.loggedBy },
    });
  }

  async resolveMaintenance(
    id: string,
    dto: ResolveMaintenanceDto,
    userId: string,
  ) {
    await this.prisma.$transaction(async (tx) => {
      const asset = await this.lockAsset(tx, id);
      if (asset.status !== 'UNDER_MAINTENANCE') {
        throw invalidTransition('This asset is not under maintenance');
      }
      const job = await tx.assetMaintenance.findFirst({
        where: { assetId: id, status: { in: [...OPEN_MAINTENANCE] } },
        orderBy: { reportedAt: 'desc' },
      });
      if (job) {
        await tx.assetMaintenance.update({
          where: { id: job.id },
          data: {
            status: 'RESOLVED',
            serviceCost: dto.serviceCost,
            resolutionNotes: dto.resolutionNotes,
            resolvedAt: new Date(),
            resolvedBy: userId,
          },
        });
      }
      const holder = await tx.assetAssignment.count({
        where: { assetId: id, isActive: true },
      });
      await tx.asset.update({
        where: { id },
        data: {
          status: holder > 0 ? 'ASSIGNED' : 'IN_STOCK',
          condition: dto.condition,
          updatedBy: userId,
        },
      });
    });
    return this.get(id);
  }

  /** Takes the asset back from its holder, cancels open jobs and requests. */
  async retire(id: string, userId: string) {
    await this.prisma.$transaction(async (tx) => {
      const asset = await this.lockAsset(tx, id);
      if (asset.status === 'RETIRED') {
        throw invalidTransition('This asset is already retired');
      }
      const now = new Date();
      const today = dbDateOrToday();
      const assignment = await tx.assetAssignment.findFirst({
        where: { assetId: id, isActive: true },
      });
      if (assignment) {
        await tx.assetAssignment.update({
          where: { id: assignment.id },
          data: {
            isActive: false,
            // Never before the assigned date, even if it was future-dated.
            returnedDate:
              today < assignment.assignedDate ? assignment.assignedDate : today,
            returnedBy: userId,
          },
        });
      }
      await tx.assetMaintenance.updateMany({
        where: { assetId: id, status: { in: [...OPEN_MAINTENANCE] } },
        data: {
          status: 'CANCELLED',
          resolvedAt: now,
          resolvedBy: userId,
          resolutionNotes: 'Asset retired',
        },
      });
      await tx.assetRequest.updateMany({
        where: { assetId: id, status: 'PENDING' },
        data: {
          status: 'CANCELLED',
          reviewedBy: userId,
          reviewedAt: now,
          reviewComments: 'Asset retired',
        },
      });
      await tx.asset.update({
        where: { id },
        data: { status: 'RETIRED', updatedBy: userId },
      });
    });
  }

  async restore(id: string, userId: string) {
    await this.prisma.$transaction(async (tx) => {
      const asset = await this.lockAsset(tx, id);
      if (asset.status !== 'RETIRED') {
        throw invalidTransition('Only a retired asset can be restored');
      }
      await tx.asset.update({
        where: { id },
        data: { status: 'IN_STOCK', updatedBy: userId },
      });
    });
  }

  // -------------------------------------------------------------------------
  // Documents
  // -------------------------------------------------------------------------

  async addDocument(
    id: string,
    file: Express.Multer.File,
    documentType: string | undefined,
    userId: string,
  ) {
    try {
      await this.findAsset(this.prisma, id);
    } catch (error) {
      unlink(file.path, () => undefined);
      throw error;
    }
    const document = await this.prisma.assetDocument.create({
      data: {
        assetId: id,
        documentType: documentType ?? 'Other',
        documentName: file.originalname.slice(0, 255),
        storagePath: file.filename,
        fileSize: BigInt(file.size),
        mimeType: file.mimetype,
        uploadedBy: userId,
        uploadedAt: new Date(),
      },
    });
    return {
      id: document.id,
      documentType: document.documentType,
      documentName: document.documentName,
      mimeType: document.mimeType,
      fileSize: file.size,
      uploadedAt: document.uploadedAt,
    };
  }

  async getDocumentForDownload(documentId: string) {
    const document = await this.prisma.assetDocument.findUnique({
      where: { id: documentId },
    });
    if (!document) throw notFound('Document');
    const filePath = join(getUploadsDir(), document.storagePath);
    if (!existsSync(filePath)) {
      throw new NotFoundException('Document file is no longer available');
    }
    return { document, filePath };
  }

  async removeDocument(documentId: string) {
    const document = await this.prisma.assetDocument.findUnique({
      where: { id: documentId },
    });
    if (!document) throw notFound('Document');
    await this.prisma.assetDocument.delete({ where: { id: documentId } });
    unlink(join(getUploadsDir(), document.storagePath), () => {
      // Best-effort cleanup — a missing file on disk must not fail the request.
    });
    return document;
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------

  /** Newest first: creation, hand-overs, repairs, retire/restore. */
  private async history(asset: AssetRow) {
    const [assignments, maintenances, audits] = await Promise.all([
      this.prisma.assetAssignment.findMany({
        where: { assetId: asset.id },
        include: { employee: { select: EMPLOYEE_SUMMARY_SELECT } },
      }),
      this.prisma.assetMaintenance.findMany({
        where: { assetId: asset.id },
        include: { vendor: ID_NAME },
      }),
      this.prisma.auditLog.findMany({
        where: {
          entityType: 'Asset',
          entityId: asset.id,
          action: { in: HISTORY_AUDIT_ACTIONS },
        },
        select: { action: true, createdAt: true },
      }),
    ]);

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
        label:
          audit.action === 'ASSET_RETIRED' ? 'Retired' : 'Restored to stock',
        timestamp: audit.createdAt,
      });
    }
    return events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  private toResponse(asset: AssetRow) {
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

  private async findAsset(db: AssetDb, id: string) {
    const asset = await db.asset.findFirst({
      where: { id, isArchived: false },
      select: { id: true, status: true },
    });
    if (!asset) throw notFound('Asset');
    return asset;
  }

  /** Row-locks the asset for the rest of the transaction, then reads it. */
  private async lockAsset(tx: AssetDb, id: string) {
    await tx.$queryRaw`SELECT id FROM assets WHERE id = ${id}::uuid FOR UPDATE`;
    return this.findAsset(tx, id);
  }

  private async assertRefs(dto: UpdateAssetDto) {
    if (dto.purchaseVendorId) await this.assertVendor(dto.purchaseVendorId);
    if (dto.currentLocationId) await this.assertLocation(dto.currentLocationId);
  }

  private async assertVendor(id: string) {
    assertActiveRef(
      await this.prisma.assetVendor.findUnique({
        where: { id },
        select: { isActive: true },
      }),
      'Vendor',
    );
  }

  private async assertLocation(id: string) {
    assertActiveRef(
      await this.prisma.assetLocation.findUnique({
        where: { id },
        select: { isActive: true },
      }),
      'Location',
    );
  }
}
