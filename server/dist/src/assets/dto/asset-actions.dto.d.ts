import { AssetCondition } from '../../../generated/prisma/client';
export declare class AssignAssetDto {
    employeeId: string;
    assignedDate?: string;
    locationId?: string;
    notes?: string;
}
export declare class ReturnAssetDto {
    returnedDate?: string;
    condition?: AssetCondition;
    notes?: string;
}
export declare class StartMaintenanceDto {
    issueDescription: string;
    vendorId?: string;
}
export declare class ResolveMaintenanceDto {
    serviceCost?: number;
    resolutionNotes?: string;
    condition?: AssetCondition;
}
export declare class UploadAssetDocumentDto {
    documentType?: string;
}
