import { type AssetStatus } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { type AssetDb } from './asset.util';
import type { AssignAssetDto, ResolveMaintenanceDto, ReturnAssetDto, StartMaintenanceDto } from './dto/asset-actions.dto';
import type { CreateAssetDto } from './dto/create-asset.dto';
import type { QueryAssetsDto } from './dto/query-assets.dto';
import type { UpdateAssetDto } from './dto/update-asset.dto';
export interface HistoryEvent {
    type: string;
    label: string;
    timestamp: Date;
    detail?: string | null;
}
export declare class AssetsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(query: QueryAssetsDto): Promise<{
        items: {
            id: string;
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
            status: AssetStatus;
            condition: import("../../generated/prisma/enums").AssetCondition;
            purchaseDate: string | null;
            purchaseCost: number | null;
            purchaseVendor: {
                id: string;
                name: string;
            } | null;
            warrantyExpiresAt: string | null;
            location: {
                id: string;
                name: string;
            } | null;
            currentAssignment: {
                id: string;
                assignedDate: string | null;
                notes: string | null;
                location: {
                    id: string;
                    name: string;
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
            } | null;
            openMaintenance: {
                id: string;
                issueDescription: string;
                status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
                reportedAt: Date;
                vendor: {
                    id: string;
                    name: string;
                } | null;
            } | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        statusCounts: Record<AssetStatus | "ALL", number>;
        stats: Record<AssetStatus | "ALL", number>;
    }>;
    filters(): Promise<{
        categories: {
            id: string;
            name: string;
            code: string;
        }[];
        locations: {
            id: string;
            name: string;
        }[];
        vendors: {
            id: string;
            name: string;
        }[];
        departments: {
            id: string;
            name: string;
        }[];
    }>;
    assignableEmployees(search?: string): Promise<{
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
    }[]>;
    get(id: string): Promise<{
        history: HistoryEvent[];
        documents: {
            id: string;
            documentType: string;
            documentName: string;
            mimeType: string | null;
            fileSize: number | null;
            uploadedAt: Date;
            uploadedBy: {
                id: string;
                fullName: string | null;
            };
        }[];
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateAssetDto, userId: string): Promise<{
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateAssetDto, userId: string): Promise<{
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
    assign(id: string, dto: AssignAssetDto, userId: string): Promise<{
        history: HistoryEvent[];
        documents: {
            id: string;
            documentType: string;
            documentName: string;
            mimeType: string | null;
            fileSize: number | null;
            uploadedAt: Date;
            uploadedBy: {
                id: string;
                fullName: string | null;
            };
        }[];
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    markReturned(id: string, dto: ReturnAssetDto, userId: string): Promise<{
        history: HistoryEvent[];
        documents: {
            id: string;
            documentType: string;
            documentName: string;
            mimeType: string | null;
            fileSize: number | null;
            uploadedAt: Date;
            uploadedBy: {
                id: string;
                fullName: string | null;
            };
        }[];
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    returnInTx(tx: AssetDb, id: string, dto: ReturnAssetDto, userId: string): Promise<void>;
    startMaintenance(id: string, dto: StartMaintenanceDto, userId: string): Promise<{
        history: HistoryEvent[];
        documents: {
            id: string;
            documentType: string;
            documentName: string;
            mimeType: string | null;
            fileSize: number | null;
            uploadedAt: Date;
            uploadedBy: {
                id: string;
                fullName: string | null;
            };
        }[];
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    startMaintenanceInTx(tx: AssetDb, id: string, data: StartMaintenanceDto & {
        loggedBy: string;
        reportedByEmployeeId?: string;
        originRequestId?: string;
    }): Promise<void>;
    resolveMaintenance(id: string, dto: ResolveMaintenanceDto, userId: string): Promise<{
        history: HistoryEvent[];
        documents: {
            id: string;
            documentType: string;
            documentName: string;
            mimeType: string | null;
            fileSize: number | null;
            uploadedAt: Date;
            uploadedBy: {
                id: string;
                fullName: string | null;
            };
        }[];
        id: string;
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
        status: AssetStatus;
        condition: import("../../generated/prisma/enums").AssetCondition;
        purchaseDate: string | null;
        purchaseCost: number | null;
        purchaseVendor: {
            id: string;
            name: string;
        } | null;
        warrantyExpiresAt: string | null;
        location: {
            id: string;
            name: string;
        } | null;
        currentAssignment: {
            id: string;
            assignedDate: string | null;
            notes: string | null;
            location: {
                id: string;
                name: string;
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
        } | null;
        openMaintenance: {
            id: string;
            issueDescription: string;
            status: import("../../generated/prisma/enums").AssetMaintenanceStatus;
            reportedAt: Date;
            vendor: {
                id: string;
                name: string;
            } | null;
        } | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    retire(id: string, userId: string): Promise<void>;
    restore(id: string, userId: string): Promise<void>;
    addDocument(id: string, file: Express.Multer.File, documentType: string | undefined, userId: string): Promise<{
        id: string;
        documentType: string;
        documentName: string;
        mimeType: string | null;
        fileSize: number;
        uploadedAt: Date;
    }>;
    getDocumentForDownload(documentId: string): Promise<{
        document: {
            id: string;
            createdAt: Date;
            documentType: string;
            documentName: string;
            storagePath: string;
            fileSize: bigint | null;
            mimeType: string | null;
            uploadedBy: string;
            uploadedAt: Date;
            assetId: string;
        };
        filePath: string;
    }>;
    removeDocument(documentId: string): Promise<{
        id: string;
        createdAt: Date;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        assetId: string;
    }>;
    private history;
    private toResponse;
    private findAsset;
    private lockAsset;
    private assertRefs;
    private assertVendor;
    private assertLocation;
}
