import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateDocumentDto } from './dto/create-document.dto';
import { DocumentsService } from './documents.service';
export declare class DocumentsController {
    private readonly documentsService;
    private readonly auditService;
    constructor(documentsService: DocumentsService, auditService: AuditService);
    list(employeeId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isVerified: boolean;
        expiresAt: Date | null;
        employeeId: string;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        verifiedBy: string | null;
        verifiedAt: Date | null;
    }[]>;
    create(employeeId: string, dto: CreateDocumentDto, currentUser: User): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isVerified: boolean;
        expiresAt: Date | null;
        employeeId: string;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        verifiedBy: string | null;
        verifiedAt: Date | null;
    }>;
    verify(employeeId: string, documentId: string, currentUser: User): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isVerified: boolean;
        expiresAt: Date | null;
        employeeId: string;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        verifiedBy: string | null;
        verifiedAt: Date | null;
    }>;
    remove(employeeId: string, documentId: string): Promise<{
        message: string;
    }>;
}
