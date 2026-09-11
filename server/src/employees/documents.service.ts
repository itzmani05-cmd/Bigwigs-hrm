import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateDocumentDto } from './dto/create-document.dto';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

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
    return this.prisma.employeeDocument.findMany({
      where: { employeeId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async create(employeeId: string, dto: CreateDocumentDto, uploadedBy: string) {
    await this.assertEmployeeExists(employeeId);
    return this.prisma.employeeDocument.create({
      data: {
        employeeId,
        documentType: dto.documentType,
        documentName: dto.documentName,
        storagePath: dto.storagePath,
        fileSize: dto.fileSize,
        mimeType: dto.mimeType,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
        uploadedBy,
        uploadedAt: new Date(),
      },
    });
  }

  async verify(employeeId: string, documentId: string, verifiedBy: string) {
    await this.getOwned(employeeId, documentId);
    return this.prisma.employeeDocument.update({
      where: { id: documentId },
      data: { isVerified: true, verifiedBy, verifiedAt: new Date() },
    });
  }

  async remove(employeeId: string, documentId: string) {
    await this.getOwned(employeeId, documentId);
    await this.prisma.employeeDocument.delete({ where: { id: documentId } });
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
