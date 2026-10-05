import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AssetsService } from './assets.service';
import { AssignAssetDto, ResolveMaintenanceDto, ReturnAssetDto, StartMaintenanceDto, UploadAssetDocumentDto } from './dto/asset-actions.dto';
import { CreateAssetDto } from './dto/create-asset.dto';
import { QueryAssetsDto } from './dto/query-assets.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetsController {
    private readonly assetsService;
    private readonly auditService;
    constructor(assetsService: AssetsService, auditService: AuditService);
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
            status: import("../../generated/prisma/enums").AssetStatus;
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
        statusCounts: Record<import("../../generated/prisma/enums").AssetStatus | "ALL", number>;
        stats: Record<import("../../generated/prisma/enums").AssetStatus | "ALL", number>;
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
    downloadDocument(documentId: string, res: Response): Promise<void>;
    removeDocument(documentId: string, currentUser: User): Promise<{
        message: string;
    }>;
    get(id: string): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    create(dto: CreateAssetDto, currentUser: User): Promise<{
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    update(id: string, dto: UpdateAssetDto, currentUser: User): Promise<{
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    remove(id: string, currentUser: User): Promise<{
        message: string;
    }>;
    assign(id: string, dto: AssignAssetDto, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    markReturned(id: string, dto: ReturnAssetDto, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    startMaintenance(id: string, dto: StartMaintenanceDto, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    resolveMaintenance(id: string, dto: ResolveMaintenanceDto, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    retire(id: string, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    restore(id: string, currentUser: User): Promise<{
        history: import("./assets.service").HistoryEvent[];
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
        status: import("../../generated/prisma/enums").AssetStatus;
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
    uploadDocument(id: string, file: Express.Multer.File | undefined, dto: UploadAssetDocumentDto, currentUser: User): Promise<{
        id: string;
        documentType: string;
        documentName: string;
        mimeType: string | null;
        fileSize: number;
        uploadedAt: Date;
    } | {
        message: string;
    }>;
    private log;
}
