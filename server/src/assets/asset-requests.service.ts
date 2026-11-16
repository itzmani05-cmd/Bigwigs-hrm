import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  assertActiveRef,
  dateOrNull,
  EMPLOYEE_SUMMARY_SELECT,
  ID_NAME,
  notFound,
  toEmployeeSummary,
} from './asset.util';
import { AssetsService } from './assets.service';
import type {
  CreateAssetRequestDto,
  QueryAssetRequestsDto,
} from './dto/asset-requests.dto';

const REQUEST_INCLUDE = {
  employee: { select: EMPLOYEE_SUMMARY_SELECT },
  asset: { select: { id: true, assetTag: true, name: true } },
  category: { select: { id: true, name: true, code: true } },
  reviewedByUser: { select: { id: true, fullName: true } },
} satisfies Prisma.AssetRequestInclude;

type RequestRow = Prisma.AssetRequestGetPayload<{
  include: typeof REQUEST_INCLUDE;
}>;

const toRequestResponse = (request: RequestRow) => ({
  id: request.id,
  requestType: request.requestType,
  status: request.status,
  urgency: request.urgency,
  reason: request.reason,
  asset: request.asset,
  category: request.category,
  employee: toEmployeeSummary(request.employee),
  requestedAt: request.requestedAt,
  reviewedAt: request.reviewedAt,
  reviewedBy: request.reviewedByUser,
  reviewComments: request.reviewComments,
});

const ASSET_REQUEST_LABEL: Record<string, string> = {
  NEW_ASSET: 'Requested a new',
  REPORT_ISSUE: 'Reported an issue with',
  REPLACEMENT: 'Requested a replacement for',
  RETURN: 'Asked to return',
};

@Injectable()
export class AssetRequestsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly assets: AssetsService,
  ) {}

  // -------------------------------------------------------------------------
  // Review (asset managers)
  // -------------------------------------------------------------------------

  async list(query: QueryAssetRequestsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where: Prisma.AssetRequestWhereInput = {
      status: query.status,
      requestType: query.requestType,
    };
    const [requests, total, pendingCount] = await this.prisma.$transaction([
      this.prisma.assetRequest.findMany({
        where,
        include: REQUEST_INCLUDE,
        orderBy: { requestedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.assetRequest.count({ where }),
      this.prisma.assetRequest.count({ where: { status: 'PENDING' } }),
    ]);
    return {
      items: requests.map(toRequestResponse),
      total,
      page,
      limit,
      pendingCount,
    };
  }

  /**
   * Approving a REPORT_ISSUE opens a repair job and approving a RETURN takes
   * the asset back. NEW_ASSET and REPLACEMENT are only marked approved; the
   * asset manager then assigns a unit from stock.
   */
  async approve(id: string, comments: string | undefined, userId: string) {
    await this.prisma.$transaction(async (tx) => {
      const request = await this.claimPending(tx, id, {
        status: 'APPROVED',
        reviewedBy: userId,
        reviewedAt: new Date(),
        reviewComments: comments,
      });

      if (request.requestType === 'REPORT_ISSUE' && request.assetId) {
        await this.assets.startMaintenanceInTx(tx, request.assetId, {
          issueDescription: request.reason,
          loggedBy: userId,
          reportedByEmployeeId: request.employeeId,
          originRequestId: request.id,
        });
      }

      if (request.requestType === 'RETURN' && request.assetId) {
        const holder = await tx.assetAssignment.findFirst({
          where: { assetId: request.assetId, isActive: true },
          select: { employeeId: true },
        });
        if (holder?.employeeId !== request.employeeId) {
          throw new ConflictException(
            'This asset is no longer assigned to the requester',
          );
        }
        await this.assets.returnInTx(
          tx,
          request.assetId,
          { notes: request.reason },
          userId,
        );
      }
    });
    return this.get(id);
  }

  async reject(id: string, comments: string | undefined, userId: string) {
    await this.prisma.$transaction((tx) =>
      this.claimPending(tx, id, {
        status: 'REJECTED',
        reviewedBy: userId,
        reviewedAt: new Date(),
        reviewComments: comments,
      }),
    );
    return this.get(id);
  }

  private async get(id: string) {
    const request = await this.prisma.assetRequest.findUnique({
      where: { id },
      include: REQUEST_INCLUDE,
    });
    if (!request) throw notFound('Request');
    return toRequestResponse(request);
  }

  /** Moves a PENDING request on; a conditional update so two reviewers can't both act. */
  private async claimPending(
    tx: Prisma.TransactionClient,
    id: string,
    data: Prisma.AssetRequestUncheckedUpdateManyInput,
  ) {
    const { count } = await tx.assetRequest.updateMany({
      where: { id, status: 'PENDING' },
      data,
    });
    const request = await tx.assetRequest.findUnique({ where: { id } });
    if (!request) throw notFound('Request');
    if (count === 0) {
      throw new ConflictException('This request has already been reviewed');
    }
    return request;
  }

  // -------------------------------------------------------------------------
  // Self-service (any employee)
  // -------------------------------------------------------------------------

  async myOverview(userId: string) {
    const employeeId = await this.employeeIdFor(userId);
    const [assignments, requests, pastAssignments, categories] =
      await Promise.all([
        this.prisma.assetAssignment.findMany({
          where: { employeeId, isActive: true },
          orderBy: { assignedDate: 'desc' },
          include: {
            location: ID_NAME,
            asset: {
              include: {
                category: { select: { id: true, name: true, code: true } },
              },
            },
          },
        }),
        this.prisma.assetRequest.findMany({
          where: { employeeId },
          orderBy: { requestedAt: 'desc' },
          take: 100,
          include: REQUEST_INCLUDE,
        }),
        this.prisma.assetAssignment.findMany({
          where: { employeeId },
          include: { asset: { select: { name: true } } },
        }),
        this.prisma.assetCategory.findMany({
          where: { isActive: true },
          orderBy: { name: 'asc' },
          select: { id: true, name: true, code: true },
        }),
      ]);

    const pendingReturns = new Set(
      requests
        .filter((r) => r.requestType === 'RETURN' && r.status === 'PENDING')
        .map((r) => r.assetId),
    );

    const history: Array<{ id: string; label: string; timestamp: Date }> = [];
    for (const assignment of pastAssignments) {
      history.push({
        id: `${assignment.id}-assigned`,
        label: `${assignment.asset.name} was assigned to you`,
        timestamp: assignment.assignedDate,
      });
      if (assignment.returnedDate) {
        history.push({
          id: `${assignment.id}-returned`,
          label: `You returned ${assignment.asset.name}`,
          timestamp: assignment.returnedDate,
        });
      }
    }
    for (const request of requests) {
      const subject = request.asset?.name ?? request.category?.name ?? 'asset';
      history.push({
        id: `${request.id}-requested`,
        label: `${ASSET_REQUEST_LABEL[request.requestType]} ${subject}`,
        timestamp: request.requestedAt,
      });
      if (request.reviewedAt && request.status !== 'CANCELLED') {
        history.push({
          id: `${request.id}-reviewed`,
          label: `Your request for ${subject} was ${request.status.toLowerCase()}`,
          timestamp: request.reviewedAt,
        });
      }
    }
    history.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return {
      assets: assignments.map((assignment) => ({
        id: assignment.asset.id,
        assignmentId: assignment.id,
        assetTag: assignment.asset.assetTag,
        name: assignment.asset.name,
        category: assignment.asset.category,
        brand: assignment.asset.brand,
        model: assignment.asset.model,
        serialNumber: assignment.asset.serialNumber,
        specification: assignment.asset.specification,
        condition: assignment.asset.condition,
        status: assignment.asset.status,
        warrantyExpiresAt: dateOrNull(assignment.asset.warrantyExpiresAt),
        assignedDate: dateOrNull(assignment.assignedDate),
        location: assignment.location,
        returnPending: pendingReturns.has(assignment.asset.id),
      })),
      requests: requests.map(toRequestResponse),
      history,
      categories,
    };
  }

  async createRequest(userId: string, dto: CreateAssetRequestDto) {
    const employeeId = await this.employeeIdFor(userId);

    if (dto.requestType === 'NEW_ASSET') {
      assertActiveRef(
        await this.prisma.assetCategory.findUnique({
          where: { id: dto.categoryId! },
          select: { isActive: true },
        }),
        'Category',
      );
    } else {
      // Check-then-insert must be one atomic step per asset: row-lock the asset
      // so simultaneous identical requests cannot all see "no duplicate".
      const request = await this.prisma.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM assets WHERE id = ${dto.assetId!}::uuid FOR UPDATE`;
        const holding = await tx.assetAssignment.findFirst({
          where: { assetId: dto.assetId!, employeeId, isActive: true },
          select: { id: true },
        });
        if (!holding) {
          throw new BadRequestException('This asset is not assigned to you');
        }
        const duplicate = await tx.assetRequest.findFirst({
          where: {
            assetId: dto.assetId,
            requestType: dto.requestType,
            status: 'PENDING',
          },
          select: { id: true },
        });
        if (duplicate) {
          throw new ConflictException(
            'You already have a pending request of this kind for this asset',
          );
        }
        return tx.assetRequest.create({
          data: {
            employeeId,
            requestType: dto.requestType,
            assetId: dto.assetId,
            reason: dto.reason,
            urgency: dto.urgency,
            requestedAt: new Date(),
          },
          include: REQUEST_INCLUDE,
        });
      });
      return toRequestResponse(request);
    }

    const request = await this.prisma.assetRequest.create({
      data: {
        employeeId,
        requestType: dto.requestType,
        categoryId: dto.categoryId,
        reason: dto.reason,
        urgency: dto.urgency,
        requestedAt: new Date(),
      },
      include: REQUEST_INCLUDE,
    });
    return toRequestResponse(request);
  }

  async cancelRequest(userId: string, id: string) {
    const employeeId = await this.employeeIdFor(userId);
    const { count } = await this.prisma.assetRequest.updateMany({
      where: { id, employeeId, status: 'PENDING' },
      data: { status: 'CANCELLED' },
    });
    if (count === 0) {
      throw new ConflictException(
        'Only your own pending requests can be cancelled',
      );
    }
    return this.get(id);
  }

  private async employeeIdFor(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new ForbiddenException('Your account has no employee profile');
    }
    return employee.id;
  }
}
