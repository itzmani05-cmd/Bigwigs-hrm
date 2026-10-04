import { ClientStatus } from '../../../../generated/prisma/client';
export declare const GSTIN_PATTERN: RegExp;
export declare class CreateClientDto {
    name: string;
    contactPerson?: string;
    contactRole?: string;
    email?: string;
    phone?: string;
    website?: string;
    gstin?: string | null;
    industryId?: string | null;
    status?: ClientStatus;
    billingAddressLine1?: string;
    billingAddressLine2?: string;
    billingCity?: string;
    billingState?: string;
    billingCountry?: string;
    billingPostalCode?: string;
    notes?: string;
}
