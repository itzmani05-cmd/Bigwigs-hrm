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
exports.AssetsService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path_1 = require("path");
const prisma_service_1 = require("../prisma/prisma.service");
const task_attachments_storage_1 = require("../tasks/task-attachments.storage");
const asset_util_1 = require("./asset.util");
const OPEN_MAINTENANCE = ['REPORTED', 'IN_PROGRESS'];
const ASSET_INCLUDE = {
    category: { select: { id: true, name: true, code: true } },
    currentLocation: asset_util_1.ID_NAME,
    purchaseVendor: asset_util_1.ID_NAME,
    assignments: {
        where: { isActive: true },
        take: 1,
        include: {
            employee: { select: asset_util_1.EMPLOYEE_SUMMARY_SELECT },
            location: asset_util_1.ID_NAME,
        },
    },
    maintenances: {
        where: { status: { in: [...OPEN_MAINTENANCE] } },
        orderBy: { reportedAt: 'desc' },
        take: 1,
        include: { vendor: asset_util_1.ID_NAME },
    },
};
const DUPLICATE_MESSAGE = 'Another asset already uses this asset tag or serial number';
const HISTORY_AUDIT_ACTIONS = ['ASSET_RETIRED', 'ASSET_RESTORED'];
let AssetsService = class AssetsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const search = query.search?.trim();
        const base = {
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
        const where = { ...base, status: query.status };
        const [assets, total, filteredByStatus, allByStatus] = await this.prisma.$transaction([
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
        const countsOf = (rows) => {
            const counts = {
                ALL: 0,
                IN_STOCK: 0,
                ASSIGNED: 0,
                UNDER_MAINTENANCE: 0,
                RETIRED: 0,
            };
            for (const row of rows) {
                const count = row._count._all;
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
    async assignableEmployees(search) {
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
            select: asset_util_1.EMPLOYEE_SUMMARY_SELECT,
        });
        return employees.map(asset_util_1.toEmployeeSummary);
    }
    async get(id) {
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
        if (!asset)
            throw (0, asset_util_1.notFound)('Asset');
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
    async create(dto, userId) {
        const category = await this.prisma.assetCategory.findUnique({
            where: { id: dto.categoryId },
            select: { isActive: true, code: true },
        });
        (0, asset_util_1.assertActiveRef)(category, 'Category');
        await this.assertRefs(dto);
        const { assetTag, purchaseDate, warrantyExpiresAt, ...rest } = dto;
        try {
            const asset = await this.prisma.$transaction(async (tx) => tx.asset.create({
                data: {
                    ...rest,
                    assetTag: assetTag ?? (await (0, asset_util_1.nextAssetTag)(tx, category.code)),
                    purchaseDate: (0, asset_util_1.optionalDbDate)(purchaseDate),
                    warrantyExpiresAt: (0, asset_util_1.optionalDbDate)(warrantyExpiresAt),
                    createdBy: userId,
                    updatedBy: userId,
                },
                include: ASSET_INCLUDE,
            }));
            return this.toResponse(asset);
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, DUPLICATE_MESSAGE);
        }
    }
    async update(id, dto, userId) {
        await this.findAsset(this.prisma, id);
        if (dto.categoryId) {
            const category = await this.prisma.assetCategory.findUnique({
                where: { id: dto.categoryId },
                select: { isActive: true },
            });
            (0, asset_util_1.assertActiveRef)(category, 'Category');
        }
        await this.assertRefs(dto);
        const { purchaseDate, warrantyExpiresAt, ...rest } = dto;
        try {
            const asset = await this.prisma.asset.update({
                where: { id },
                data: {
                    ...rest,
                    purchaseDate: (0, asset_util_1.optionalDbDate)(purchaseDate),
                    warrantyExpiresAt: (0, asset_util_1.optionalDbDate)(warrantyExpiresAt),
                    updatedBy: userId,
                },
                include: ASSET_INCLUDE,
            });
            return this.toResponse(asset);
        }
        catch (error) {
            return (0, asset_util_1.rethrowIfDuplicate)(error, DUPLICATE_MESSAGE);
        }
    }
    async remove(id) {
        await this.findAsset(this.prisma, id);
        const [assignments, maintenances, requests, documents] = await Promise.all([
            this.prisma.assetAssignment.count({ where: { assetId: id } }),
            this.prisma.assetMaintenance.count({ where: { assetId: id } }),
            this.prisma.assetRequest.count({ where: { assetId: id } }),
            this.prisma.assetDocument.count({ where: { assetId: id } }),
        ]);
        if (assignments + maintenances + requests + documents > 0) {
            throw new common_1.ConflictException('This asset has history. Retire it instead of deleting it.');
        }
        await this.prisma.asset.delete({ where: { id } });
    }
    async assign(id, dto, userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: dto.employeeId },
            select: { employmentStatus: true },
        });
        if (!employee)
            throw new common_1.BadRequestException('Employee not found');
        if (!['ACTIVE', 'ON_LEAVE'].includes(employee.employmentStatus)) {
            throw new common_1.BadRequestException('Assets can only go to active employees');
        }
        if (dto.locationId)
            await this.assertLocation(dto.locationId);
        await this.prisma.$transaction(async (tx) => {
            const asset = await this.lockAsset(tx, id);
            if (asset.status !== 'IN_STOCK') {
                throw (0, asset_util_1.invalidTransition)('Only an asset that is in stock can be assigned');
            }
            await tx.assetAssignment.create({
                data: {
                    assetId: id,
                    employeeId: dto.employeeId,
                    locationId: dto.locationId,
                    assignedDate: (0, asset_util_1.dbDateOrToday)(dto.assignedDate),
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
    async markReturned(id, dto, userId) {
        await this.prisma.$transaction((tx) => this.returnInTx(tx, id, dto, userId));
        return this.get(id);
    }
    async returnInTx(tx, id, dto, userId) {
        const asset = await this.lockAsset(tx, id);
        const assignment = await tx.assetAssignment.findFirst({
            where: { assetId: id, isActive: true },
        });
        if (!assignment) {
            throw (0, asset_util_1.invalidTransition)('This asset is not assigned to anyone');
        }
        const returnedDate = (0, asset_util_1.dbDateOrToday)(dto.returnedDate);
        if (returnedDate < assignment.assignedDate) {
            throw new common_1.BadRequestException('The return date cannot be before the assigned date');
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
                status: asset.status === 'ASSIGNED' ? 'IN_STOCK' : undefined,
                condition: dto.condition,
                updatedBy: userId,
            },
        });
    }
    async startMaintenance(id, dto, userId) {
        if (dto.vendorId)
            await this.assertVendor(dto.vendorId);
        await this.prisma.$transaction((tx) => this.startMaintenanceInTx(tx, id, { ...dto, loggedBy: userId }));
        return this.get(id);
    }
    async startMaintenanceInTx(tx, id, data) {
        const asset = await this.lockAsset(tx, id);
        if (asset.status !== 'IN_STOCK' && asset.status !== 'ASSIGNED') {
            throw (0, asset_util_1.invalidTransition)(asset.status === 'RETIRED'
                ? 'A retired asset cannot be sent for repair'
                : 'This asset is already under maintenance');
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
    async resolveMaintenance(id, dto, userId) {
        await this.prisma.$transaction(async (tx) => {
            const asset = await this.lockAsset(tx, id);
            if (asset.status !== 'UNDER_MAINTENANCE') {
                throw (0, asset_util_1.invalidTransition)('This asset is not under maintenance');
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
    async retire(id, userId) {
        await this.prisma.$transaction(async (tx) => {
            const asset = await this.lockAsset(tx, id);
            if (asset.status === 'RETIRED') {
                throw (0, asset_util_1.invalidTransition)('This asset is already retired');
            }
            const now = new Date();
            const today = (0, asset_util_1.dbDateOrToday)();
            const assignment = await tx.assetAssignment.findFirst({
                where: { assetId: id, isActive: true },
            });
            if (assignment) {
                await tx.assetAssignment.update({
                    where: { id: assignment.id },
                    data: {
                        isActive: false,
                        returnedDate: today < assignment.assignedDate ? assignment.assignedDate : today,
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
    async restore(id, userId) {
        await this.prisma.$transaction(async (tx) => {
            const asset = await this.lockAsset(tx, id);
            if (asset.status !== 'RETIRED') {
                throw (0, asset_util_1.invalidTransition)('Only a retired asset can be restored');
            }
            await tx.asset.update({
                where: { id },
                data: { status: 'IN_STOCK', updatedBy: userId },
            });
        });
    }
    async addDocument(id, file, documentType, userId) {
        try {
            await this.findAsset(this.prisma, id);
        }
        catch (error) {
            (0, fs_1.unlink)(file.path, () => undefined);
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
    async getDocumentForDownload(documentId) {
        const document = await this.prisma.assetDocument.findUnique({
            where: { id: documentId },
        });
        if (!document)
            throw (0, asset_util_1.notFound)('Document');
        const filePath = (0, path_1.join)((0, task_attachments_storage_1.getUploadsDir)(), document.storagePath);
        if (!(0, fs_1.existsSync)(filePath)) {
            throw new common_1.NotFoundException('Document file is no longer available');
        }
        return { document, filePath };
    }
    async removeDocument(documentId) {
        const document = await this.prisma.assetDocument.findUnique({
            where: { id: documentId },
        });
        if (!document)
            throw (0, asset_util_1.notFound)('Document');
        await this.prisma.assetDocument.delete({ where: { id: documentId } });
        (0, fs_1.unlink)((0, path_1.join)((0, task_attachments_storage_1.getUploadsDir)(), document.storagePath), () => {
        });
        return document;
    }
    async history(asset) {
        const [assignments, maintenances, audits] = await Promise.all([
            this.prisma.assetAssignment.findMany({
                where: { assetId: asset.id },
                include: { employee: { select: asset_util_1.EMPLOYEE_SUMMARY_SELECT } },
            }),
            this.prisma.assetMaintenance.findMany({
                where: { assetId: asset.id },
                include: { vendor: asset_util_1.ID_NAME },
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
        const events = [
            {
                type: 'CREATED',
                label: 'Added to inventory',
                timestamp: asset.createdAt,
            },
        ];
        for (const assignment of assignments) {
            const name = (0, asset_util_1.toEmployeeSummary)(assignment.employee).name;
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
    toResponse(asset) {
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
            purchaseDate: (0, asset_util_1.dateOrNull)(asset.purchaseDate),
            purchaseCost: (0, asset_util_1.moneyOrNull)(asset.purchaseCost),
            purchaseVendor: asset.purchaseVendor,
            warrantyExpiresAt: (0, asset_util_1.dateOrNull)(asset.warrantyExpiresAt),
            location: asset.currentLocation,
            currentAssignment: assignment
                ? {
                    id: assignment.id,
                    assignedDate: (0, asset_util_1.dateOrNull)(assignment.assignedDate),
                    notes: assignment.notes,
                    location: assignment.location,
                    employee: (0, asset_util_1.toEmployeeSummary)(assignment.employee),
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
    async findAsset(db, id) {
        const asset = await db.asset.findFirst({
            where: { id, isArchived: false },
            select: { id: true, status: true },
        });
        if (!asset)
            throw (0, asset_util_1.notFound)('Asset');
        return asset;
    }
    async lockAsset(tx, id) {
        await tx.$queryRaw `SELECT id FROM assets WHERE id = ${id}::uuid FOR UPDATE`;
        return this.findAsset(tx, id);
    }
    async assertRefs(dto) {
        if (dto.purchaseVendorId)
            await this.assertVendor(dto.purchaseVendorId);
        if (dto.currentLocationId)
            await this.assertLocation(dto.currentLocationId);
    }
    async assertVendor(id) {
        (0, asset_util_1.assertActiveRef)(await this.prisma.assetVendor.findUnique({
            where: { id },
            select: { isActive: true },
        }), 'Vendor');
    }
    async assertLocation(id) {
        (0, asset_util_1.assertActiveRef)(await this.prisma.assetLocation.findUnique({
            where: { id },
            select: { isActive: true },
        }), 'Location');
    }
};
exports.AssetsService = AssetsService;
exports.AssetsService = AssetsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AssetsService);
//# sourceMappingURL=assets.service.js.map