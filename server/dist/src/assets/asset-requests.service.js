"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetRequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const asset_util_1 = require("./asset.util");
const assets_service_1 = require("./assets.service");
const REQUEST_INCLUDE = {
    employee: { select: asset_util_1.EMPLOYEE_SUMMARY_SELECT },
    asset: { select: { id: true, assetTag: true, name: true } },
    category: { select: { id: true, name: true, code: true } },
    reviewedByUser: { select: { id: true, fullName: true } },
};
const toRequestResponse = (request) => ({
    id: request.id,
    requestType: request.requestType,
    status: request.status,
    urgency: request.urgency,
    reason: request.reason,
    asset: request.asset,
    category: request.category,
    employee: (0, asset_util_1.toEmployeeSummary)(request.employee),
    requestedAt: request.requestedAt,
    reviewedAt: request.reviewedAt,
    reviewedBy: request.reviewedByUser,
    reviewComments: request.reviewComments,
});
const ASSET_REQUEST_LABEL = {
    NEW_ASSET: 'Requested a new',
    REPORT_ISSUE: 'Reported an issue with',
    REPLACEMENT: 'Requested a replacement for',
    RETURN: 'Asked to return',
};
let AssetRequestsService = class AssetRequestsService {
    prisma;
    assets;
    constructor(prisma, assets) {
        this.prisma = prisma;
        this.assets = assets;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = {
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
    async approve(id, comments, userId) {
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
                    throw new common_1.ConflictException('This asset is no longer assigned to the requester');
                }
                await this.assets.returnInTx(tx, request.assetId, { notes: request.reason }, userId);
            }
        });
        return this.get(id);
    }
    async reject(id, comments, userId) {
        await this.prisma.$transaction((tx) => this.claimPending(tx, id, {
            status: 'REJECTED',
            reviewedBy: userId,
            reviewedAt: new Date(),
            reviewComments: comments,
        }));
        return this.get(id);
    }
    async get(id) {
        const request = await this.prisma.assetRequest.findUnique({
            where: { id },
            include: REQUEST_INCLUDE,
        });
        if (!request)
            throw (0, asset_util_1.notFound)('Request');
        return toRequestResponse(request);
    }
    async claimPending(tx, id, data) {
        const { count } = await tx.assetRequest.updateMany({
            where: { id, status: 'PENDING' },
            data,
        });
        const request = await tx.assetRequest.findUnique({ where: { id } });
        if (!request)
            throw (0, asset_util_1.notFound)('Request');
        if (count === 0) {
            throw new common_1.ConflictException('This request has already been reviewed');
        }
        return request;
    }
    async myOverview(userId) {
        const employeeId = await this.employeeIdFor(userId);
        const [assignments, requests, pastAssignments, categories] = await Promise.all([
            this.prisma.assetAssignment.findMany({
                where: { employeeId, isActive: true },
                orderBy: { assignedDate: 'desc' },
                include: {
                    location: asset_util_1.ID_NAME,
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
        const pendingReturns = new Set(requests
            .filter((r) => r.requestType === 'RETURN' && r.status === 'PENDING')
            .map((r) => r.assetId));
        const history = [];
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
                warrantyExpiresAt: (0, asset_util_1.dateOrNull)(assignment.asset.warrantyExpiresAt),
                assignedDate: (0, asset_util_1.dateOrNull)(assignment.assignedDate),
                location: assignment.location,
                returnPending: pendingReturns.has(assignment.asset.id),
            })),
            requests: requests.map(toRequestResponse),
            history,
            categories,
        };
    }
    async createRequest(userId, dto) {
        const employeeId = await this.employeeIdFor(userId);
        if (dto.requestType === 'NEW_ASSET') {
            (0, asset_util_1.assertActiveRef)(await this.prisma.assetCategory.findUnique({
                where: { id: dto.categoryId },
                select: { isActive: true },
            }), 'Category');
        }
        else {
            const holding = await this.prisma.assetAssignment.findFirst({
                where: { assetId: dto.assetId, employeeId, isActive: true },
                select: { id: true },
            });
            if (!holding) {
                throw new common_1.BadRequestException('This asset is not assigned to you');
            }
            const duplicate = await this.prisma.assetRequest.findFirst({
                where: {
                    assetId: dto.assetId,
                    requestType: dto.requestType,
                    status: 'PENDING',
                },
                select: { id: true },
            });
            if (duplicate) {
                throw new common_1.ConflictException('You already have a pending request of this kind for this asset');
            }
        }
        const request = await this.prisma.assetRequest.create({
            data: {
                employeeId,
                requestType: dto.requestType,
                assetId: dto.requestType === 'NEW_ASSET' ? undefined : dto.assetId,
                categoryId: dto.requestType === 'NEW_ASSET' ? dto.categoryId : undefined,
                reason: dto.reason,
                urgency: dto.urgency,
                requestedAt: new Date(),
            },
            include: REQUEST_INCLUDE,
        });
        return toRequestResponse(request);
    }
    async cancelRequest(userId, id) {
        const employeeId = await this.employeeIdFor(userId);
        const { count } = await this.prisma.assetRequest.updateMany({
            where: { id, employeeId, status: 'PENDING' },
            data: { status: 'CANCELLED' },
        });
        if (count === 0) {
            throw new common_1.ConflictException('Only your own pending requests can be cancelled');
        }
        return this.get(id);
    }
    async employeeIdFor(userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
            select: { id: true },
        });
        if (!employee) {
            throw new common_1.ForbiddenException('Your account has no employee profile');
        }
        return employee.id;
    }
};
exports.AssetRequestsService = AssetRequestsService;
exports.AssetRequestsService = AssetRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        assets_service_1.AssetsService])
], AssetRequestsService);
//# sourceMappingURL=asset-requests.service.js.map