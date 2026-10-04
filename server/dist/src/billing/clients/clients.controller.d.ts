import { AuditService } from '../../audit/audit.service';
import type { User } from '../../../generated/prisma/client';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { QueryClientsDto } from './dto/query-clients.dto';
import { UpdateClientDto } from './dto/update-client.dto';
export declare class ClientsController {
    private readonly clientsService;
    private readonly auditService;
    constructor(clientsService: ClientsService, auditService: AuditService);
    list(query: QueryClientsDto): Promise<{
        items: {
            createdAt: Date;
            updatedAt: Date;
            totalInvoices: number;
            totalBilled: number;
            totalPaid: number;
            outstanding: number;
            overdue: number;
            id: string;
            name: string;
            contactPerson: string | null;
            contactRole: string | null;
            email: string | null;
            phone: string | null;
            website: string | null;
            gstin: string | null;
            status: import("../../../generated/prisma/enums").ClientStatus;
            industry: {
                id: string;
                name: string;
                label: string;
            } | null;
            location: string | null;
            billingAddress: {
                line1: string | null;
                line2: string | null;
                city: string | null;
                state: string | null;
                country: string | null;
                postalCode: string | null;
            };
            billingAddressLines: string[];
            projects: number;
        }[];
        total: number;
        page: number;
        limit: number;
        activeCount: number;
    }>;
    filters(): Promise<{
        industries: {
            id: string;
            name: string;
            label: string;
        }[];
        locations: string[];
    }>;
    get(id: string): Promise<{
        notes: string | null;
        projectList: {
            id: string;
            name: string;
            status: import("../../../generated/prisma/enums").ProjectStatus;
            projectCode: string;
        }[];
        recentInvoices: {
            grandTotal: number;
            amountPaid: number;
            balanceDue: number;
            id: string;
            status: import("../../../generated/prisma/enums").InvoiceStatus;
            dueDate: Date;
            invoiceNo: string;
            invoiceDate: Date;
        }[];
        recentPayments: {
            amount: number;
            id: string;
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            paymentNo: string;
            paymentDate: Date;
        }[];
        createdAt: Date;
        updatedAt: Date;
        totalInvoices: number;
        totalBilled: number;
        totalPaid: number;
        outstanding: number;
        overdue: number;
        id: string;
        name: string;
        contactPerson: string | null;
        contactRole: string | null;
        email: string | null;
        phone: string | null;
        website: string | null;
        gstin: string | null;
        status: import("../../../generated/prisma/enums").ClientStatus;
        industry: {
            id: string;
            name: string;
            label: string;
        } | null;
        location: string | null;
        billingAddress: {
            line1: string | null;
            line2: string | null;
            city: string | null;
            state: string | null;
            country: string | null;
            postalCode: string | null;
        };
        billingAddressLines: string[];
        projects: number;
    }>;
    create(dto: CreateClientDto, currentUser: User): Promise<{
        createdAt: Date;
        updatedAt: Date;
        totalInvoices: number;
        totalBilled: number;
        totalPaid: number;
        outstanding: number;
        overdue: number;
        id: string;
        name: string;
        contactPerson: string | null;
        contactRole: string | null;
        email: string | null;
        phone: string | null;
        website: string | null;
        gstin: string | null;
        status: import("../../../generated/prisma/enums").ClientStatus;
        industry: {
            id: string;
            name: string;
            label: string;
        } | null;
        location: string | null;
        billingAddress: {
            line1: string | null;
            line2: string | null;
            city: string | null;
            state: string | null;
            country: string | null;
            postalCode: string | null;
        };
        billingAddressLines: string[];
        projects: number;
    }>;
    update(id: string, dto: UpdateClientDto, currentUser: User): Promise<{
        createdAt: Date;
        updatedAt: Date;
        totalInvoices: number;
        totalBilled: number;
        totalPaid: number;
        outstanding: number;
        overdue: number;
        id: string;
        name: string;
        contactPerson: string | null;
        contactRole: string | null;
        email: string | null;
        phone: string | null;
        website: string | null;
        gstin: string | null;
        status: import("../../../generated/prisma/enums").ClientStatus;
        industry: {
            id: string;
            name: string;
            label: string;
        } | null;
        location: string | null;
        billingAddress: {
            line1: string | null;
            line2: string | null;
            city: string | null;
            state: string | null;
            country: string | null;
            postalCode: string | null;
        };
        billingAddressLines: string[];
        projects: number;
    }>;
    remove(id: string, currentUser: User): Promise<{
        message: string;
    }>;
}
