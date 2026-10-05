import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AssetRequestsService } from './asset-requests.service';
import { CreateAssetRequestDto, QueryAssetRequestsDto, ReviewAssetRequestDto } from './dto/asset-requests.dto';
export declare class AssetRequestsController {
    private readonly requestsService;
    private readonly auditService;
    constructor(requestsService: AssetRequestsService, auditService: AuditService);
    list(query: QueryAssetRequestsDto): Promise<{
        items: {
            id: string;
            requestType: import("../../generated/prisma/enums").AssetRequestType;
            status: import("../../generated/prisma/enums").AssetRequestStatus;
            urgency: import("../../generated/prisma/enums").Priority;
            reason: string;
            asset: {
                id: string;
                name: string;
                assetTag: string;
            } | null;
            category: {
                id: string;
                name: string;
                code: string;
            } | null;
            employee: {
                id: string;
                employeeCode: string;
                name: string;
                profilePhotoUrl: string | null;
                department: {
                    id: string;
                    name: string;
                } | null;
                designation: {
                    id: string;
                    name: string;
                } | null;
                workLocation: string | null;
            };
            requestedAt: Date;
            reviewedAt: Date | null;
            reviewedBy: {
                id: string;
                fullName: string | null;
            } | null;
            reviewComments: string | null;
        }[];
        total: number;
        page: number;
        limit: number;
        pendingCount: number;
    }>;
    approve(id: string, dto: ReviewAssetRequestDto, currentUser: User): Promise<{
        id: string;
        requestType: import("../../generated/prisma/enums").AssetRequestType;
        status: import("../../generated/prisma/enums").AssetRequestStatus;
        urgency: import("../../generated/prisma/enums").Priority;
        reason: string;
        asset: {
            id: string;
            name: string;
            assetTag: string;
        } | null;
        category: {
            id: string;
            name: string;
            code: string;
        } | null;
        employee: {
            id: string;
            employeeCode: string;
            name: string;
            profilePhotoUrl: string | null;
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
            workLocation: string | null;
        };
        requestedAt: Date;
        reviewedAt: Date | null;
        reviewedBy: {
            id: string;
            fullName: string | null;
        } | null;
        reviewComments: string | null;
    }>;
    reject(id: string, dto: ReviewAssetRequestDto, currentUser: User): Promise<{
        id: string;
        requestType: import("../../generated/prisma/enums").AssetRequestType;
        status: import("../../generated/prisma/enums").AssetRequestStatus;
        urgency: import("../../generated/prisma/enums").Priority;
        reason: string;
        asset: {
            id: string;
            name: string;
            assetTag: string;
        } | null;
        category: {
            id: string;
            name: string;
            code: string;
        } | null;
        employee: {
            id: string;
            employeeCode: string;
            name: string;
            profilePhotoUrl: string | null;
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
            workLocation: string | null;
        };
        requestedAt: Date;
        reviewedAt: Date | null;
        reviewedBy: {
            id: string;
            fullName: string | null;
        } | null;
        reviewComments: string | null;
    }>;
}
export declare class MyAssetsController {
    private readonly requestsService;
    constructor(requestsService: AssetRequestsService);
    overview(currentUser: User): Promise<{
        assets: {
            id: string;
            assignmentId: string;
            assetTag: string;
            name: string;
            category: {
                id: string;
                name: string;
                code: string;
            };
            brand: string | null;
            model: string | null;
            serialNumber: string | null;
            specification: string | null;
            condition: import("../../generated/prisma/enums").AssetCondition;
            status: import("../../generated/prisma/enums").AssetStatus;
            warrantyExpiresAt: string | null;
            assignedDate: string | null;
            location: {
                id: string;
                name: string;
            } | null;
            returnPending: boolean;
        }[];
        requests: {
            id: string;
            requestType: import("../../generated/prisma/enums").AssetRequestType;
            status: import("../../generated/prisma/enums").AssetRequestStatus;
            urgency: import("../../generated/prisma/enums").Priority;
            reason: string;
            asset: {
                id: string;
                name: string;
                assetTag: string;
            } | null;
            category: {
                id: string;
                name: string;
                code: string;
            } | null;
            employee: {
                id: string;
                employeeCode: string;
                name: string;
                profilePhotoUrl: string | null;
                department: {
                    id: string;
                    name: string;
                } | null;
                designation: {
                    id: string;
                    name: string;
                } | null;
                workLocation: string | null;
            };
            requestedAt: Date;
            reviewedAt: Date | null;
            reviewedBy: {
                id: string;
                fullName: string | null;
            } | null;
            reviewComments: string | null;
        }[];
        history: {
            id: string;
            label: string;
            timestamp: Date;
        }[];
        categories: {
            id: string;
            name: string;
            code: string;
        }[];
    }>;
    createRequest(dto: CreateAssetRequestDto, currentUser: User): Promise<{
        id: string;
        requestType: import("../../generated/prisma/enums").AssetRequestType;
        status: import("../../generated/prisma/enums").AssetRequestStatus;
        urgency: import("../../generated/prisma/enums").Priority;
        reason: string;
        asset: {
            id: string;
            name: string;
            assetTag: string;
        } | null;
        category: {
            id: string;
            name: string;
            code: string;
        } | null;
        employee: {
            id: string;
            employeeCode: string;
            name: string;
            profilePhotoUrl: string | null;
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
            workLocation: string | null;
        };
        requestedAt: Date;
        reviewedAt: Date | null;
        reviewedBy: {
            id: string;
            fullName: string | null;
        } | null;
        reviewComments: string | null;
    }>;
    cancelRequest(id: string, currentUser: User): Promise<{
        id: string;
        requestType: import("../../generated/prisma/enums").AssetRequestType;
        status: import("../../generated/prisma/enums").AssetRequestStatus;
        urgency: import("../../generated/prisma/enums").Priority;
        reason: string;
        asset: {
            id: string;
            name: string;
            assetTag: string;
        } | null;
        category: {
            id: string;
            name: string;
            code: string;
        } | null;
        employee: {
            id: string;
            employeeCode: string;
            name: string;
            profilePhotoUrl: string | null;
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
            workLocation: string | null;
        };
        requestedAt: Date;
        reviewedAt: Date | null;
        reviewedBy: {
            id: string;
            fullName: string | null;
        } | null;
        reviewComments: string | null;
    }>;
}
