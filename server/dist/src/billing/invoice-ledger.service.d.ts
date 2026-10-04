import { PrismaService } from '../prisma/prisma.service';
import { type BillingDb } from './billing.util';
export declare class InvoiceLedgerService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    sync(db: BillingDb, invoiceIds: string[], now?: Date): Promise<void>;
    refreshOverdue(now?: Date): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<import("../../generated/prisma/internal/prismaNamespace").BatchPayload>;
}
