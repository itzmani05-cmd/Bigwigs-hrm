import { randomUUID } from 'crypto';
import { extname } from 'path';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SupabaseStorageService } from '../storage/supabase-storage.service';
import type { CreateDocumentDto } from './dto/create-document.dto';
import { EMPLOYEE_DOCUMENTS_BUCKET } from './documents.storage';

const isExternalUrl = (path: string) => /^https?:\/\//i.test(path);

// fileSize is a Prisma BigInt; native JSON.stringify cannot serialize BigInt.
const serializeDocument = <T extends { fileSize: bigint | null }>(
  document: T,
) => ({
  ...document,
  fileSize: document.fileSize === null ? null : Number(document.fileSize),
});

@Injectable()
export class DocumentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: SupabaseStorageService,
  ) {}

  private async assertEmployeeExists(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
  }

  async list(employeeId: string) {
    await this.assertEmployeeExists(employeeId);
    const documents = await this.prisma.employeeDocument.findMany({
      where: { employeeId },
      orderBy: { uploadedAt: 'desc' },
    });
    return documents.map(serializeDocument);
  }

  async create(
    employeeId: string,
    dto: CreateDocumentDto,
    file: Express.Multer.File,
    uploadedBy: string,
  ) {
    await this.assertEmployeeExists(employeeId);

    // Never trust the original filename as a storage key � always a fresh random one.
    const storagePath = `${employeeId}/${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    const bucket = EMPLOYEE_DOCUMENTS_BUCKET();
    await this.storage.upload(bucket, storagePath, file.buffer, file.mimetype);

    try {
      const document = await this.prisma.employeeDocument.create({
        data: {
          employeeId,
          documentType: dto.documentType,
          documentName: dto.documentName,
          storagePath,
          fileSize: file.size,
          mimeType: file.mimetype,
          expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
          uploadedBy,
          uploadedAt: new Date(),
        },
      });
      return serializeDocument(document);
    } catch (error) {
      await this.storage.remove(bucket, [storagePath]);
      throw error;
    }
  }

  /** Short-lived URL the browser can open to view/download the file. */
  async getFileUrl(employeeId: string, documentId: string) {
    const document = await this.getOwned(employeeId, documentId);
    if (isExternalUrl(document.storagePath)) {
      return { url: document.storagePath };
    }
    const url = await this.storage.createSignedUrl(
      EMPLOYEE_DOCUMENTS_BUCKET(),
      document.storagePath,
    );
    return { url };
  }

  async verify(employeeId: string, documentId: string, verifiedBy: string) {
    await this.getOwned(employeeId, documentId);
    const updated = await this.prisma.employeeDocument.update({
      where: { id: documentId },
      data: { isVerified: true, verifiedBy, verifiedAt: new Date() },
    });
    return serializeDocument(updated);
  }

  async remove(employeeId: string, documentId: string) {
    const document = await this.getOwned(employeeId, documentId);
    await this.prisma.employeeDocument.delete({ where: { id: documentId } });
    if (!isExternalUrl(document.storagePath)) {
      await this.storage.remove(EMPLOYEE_DOCUMENTS_BUCKET(), [
        document.storagePath,
      ]);
    }
  }

  /**
   * Lets an uploader take back their own mistake: only documents they
   * uploaded themselves and that HR has not verified yet.
   */
  async removeOwnUnverified(
    employeeId: string,
    documentId: string,
    userId: string,
  ) {
    const document = await this.getOwned(employeeId, documentId);
    if (document.uploadedBy !== userId) {
      throw new ForbiddenException(
        'You can only delete documents you uploaded',
      );
    }
    if (document.isVerified) {
      throw new ForbiddenException('Verified documents cannot be deleted');
    }
    await this.remove(employeeId, documentId);
  }

  private async getOwned(employeeId: string, documentId: string) {
    const document = await this.prisma.employeeDocument.findUnique({
      where: { id: documentId },
    });
    if (!document || document.employeeId !== employeeId) {
      throw new NotFoundException('Document not found');
    }
    return document;
  }
}
