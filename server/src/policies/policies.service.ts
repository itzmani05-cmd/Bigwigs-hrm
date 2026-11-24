import { randomUUID } from 'crypto';
import { extname } from 'path';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { EMPLOYEE_DOCUMENTS_BUCKET } from '../employees/documents.storage';
import { PrismaService } from '../prisma/prisma.service';
import { SupabaseStorageService } from '../storage/supabase-storage.service';
import type {
  CreatePolicyDto,
  QueryPoliciesDto,
  UpdatePolicyDto,
} from './dto/policy.dto';
import { POLICY_STORAGE_FOLDER } from './policies.storage';

/** Offered in the category picker; HR can still type their own. */
export const DEFAULT_POLICY_CATEGORIES = [
  'Leave',
  'Attendance',
  'Overtime',
  'Shift',
  'Payroll',
  'Code of Conduct',
  'Travel & Expenses',
  'IT & Security',
  'Health & Safety',
  'Other',
];

const SELECT = {
  id: true,
  title: true,
  category: true,
  description: true,
  fileName: true,
  fileSize: true,
  mimeType: true,
  createdAt: true,
  updatedAt: true,
  uploadedByUser: { select: { fullName: true } },
} satisfies Prisma.PolicyDocumentSelect;

type PolicyRow = Prisma.PolicyDocumentGetPayload<{ select: typeof SELECT }>;

/** Lists every field on purpose: the storage path must never reach the client. */
const toResponse = (row: PolicyRow) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  description: row.description,
  fileName: row.fileName,
  // BigInt cannot be serialized to JSON.
  fileSize: row.fileSize === null ? null : Number(row.fileSize),
  mimeType: row.mimeType,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
  uploadedByName: row.uploadedByUser.fullName,
});

/** Strips any path and control characters from a client-supplied file name. */
const cleanFileName = (name: string) =>
  name
    .split(/[\\/]/)
    .pop()!
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, 255) || 'policy';

@Injectable()
export class PoliciesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: SupabaseStorageService,
  ) {}

  async list(query: QueryPoliciesDto) {
    const search = query.search?.trim();
    const rows = await this.prisma.policyDocument.findMany({
      where: {
        category: query.category
          ? { equals: query.category.trim(), mode: 'insensitive' }
          : undefined,
        OR: search
          ? [
              { title: { contains: search, mode: 'insensitive' } },
              { description: { contains: search, mode: 'insensitive' } },
              { fileName: { contains: search, mode: 'insensitive' } },
            ]
          : undefined,
      },
      select: SELECT,
      orderBy: [{ category: 'asc' }, { title: 'asc' }],
      take: 500,
    });
    return rows.map(toResponse);
  }

  /** The usual categories plus any HR has added, without duplicates. */
  async categories() {
    const used = await this.prisma.policyDocument.findMany({
      distinct: ['category'],
      select: { category: true },
    });
    return this.mergeCategories(used.map((row) => row.category));
  }

  async create(
    dto: CreatePolicyDto,
    file: Express.Multer.File,
    uploadedBy: string,
  ) {
    const category = await this.canonicalCategory(dto.category);
    const storagePath = await this.storeFile(file);
    try {
      const row = await this.prisma.policyDocument.create({
        data: {
          title: dto.title,
          category,
          description: dto.description || null,
          fileName: cleanFileName(file.originalname),
          storagePath,
          fileSize: file.size,
          mimeType: file.mimetype,
          uploadedBy,
        },
        select: SELECT,
      });
      return toResponse(row);
    } catch (error) {
      await this.removeFile(storagePath);
      throw error;
    }
  }

  /** Edits the details, and replaces the stored file when a new one is sent. */
  async update(id: string, dto: UpdatePolicyDto, file?: Express.Multer.File) {
    const existing = await this.getOrThrow(id);
    const newPath = file ? await this.storeFile(file) : null;
    try {
      const row = await this.prisma.policyDocument.update({
        where: { id },
        data: {
          title: dto.title,
          category: dto.category
            ? await this.canonicalCategory(dto.category)
            : undefined,
          description:
            dto.description === undefined ? undefined : dto.description || null,
          ...(file && newPath
            ? {
                fileName: cleanFileName(file.originalname),
                storagePath: newPath,
                fileSize: file.size,
                mimeType: file.mimetype,
              }
            : {}),
        },
        select: SELECT,
      });
      if (newPath) await this.removeFile(existing.storagePath);
      return toResponse(row);
    } catch (error) {
      if (newPath) await this.removeFile(newPath);
      throw error;
    }
  }

  /** Short-lived link the browser opens to view or download the file. */
  /** Policies the signed-in employee has already confirmed, with when. */
  async listMyAcknowledgements(userId: string) {
    const employee = await this.employeeOf(userId);
    const rows = await this.prisma.policyAcknowledgement.findMany({
      where: { employeeId: employee.id },
      select: { policyId: true, acknowledgedAt: true },
    });
    return rows;
  }

  /** Records that the signed-in employee read and agrees to a policy. Safe to repeat. */
  async acknowledge(policyId: string, userId: string) {
    await this.getOrThrow(policyId);
    const employee = await this.employeeOf(userId);
    return this.prisma.policyAcknowledgement.upsert({
      where: { policyId_employeeId: { policyId, employeeId: employee.id } },
      create: { policyId, employeeId: employee.id },
      update: {},
      select: { policyId: true, acknowledgedAt: true },
    });
  }

  private async employeeOf(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new BadRequestException('This account has no employee profile.');
    }
    return employee;
  }

  async getFileUrl(id: string) {
    const policy = await this.getOrThrow(id);
    const url = await this.storage.createSignedUrl(
      EMPLOYEE_DOCUMENTS_BUCKET(),
      policy.storagePath,
    );
    return { url };
  }

  async remove(id: string) {
    const policy = await this.getOrThrow(id);
    await this.prisma.policyDocument.delete({ where: { id } });
    await this.removeFile(policy.storagePath);
    return { id: policy.id, title: policy.title };
  }

  private async getOrThrow(id: string) {
    const policy = await this.prisma.policyDocument.findUnique({
      where: { id },
    });
    if (!policy) throw new NotFoundException('Policy document not found');
    return policy;
  }

  private async storeFile(file: Express.Multer.File) {
    // Never trust the uploaded name as a storage key: always a fresh random one.
    const path = `${POLICY_STORAGE_FOLDER}/${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    await this.storage.upload(
      EMPLOYEE_DOCUMENTS_BUCKET(),
      path,
      file.buffer,
      file.mimetype,
    );
    return path;
  }

  private removeFile(path: string) {
    return this.storage.remove(EMPLOYEE_DOCUMENTS_BUCKET(), [path]);
  }

  private mergeCategories(used: string[]) {
    const seen = new Map<string, string>();
    for (const name of [...DEFAULT_POLICY_CATEGORIES, ...used]) {
      const key = name.toLowerCase();
      if (!seen.has(key)) seen.set(key, name);
    }
    return [...seen.values()].sort((a, b) => a.localeCompare(b));
  }

  /** "leave" becomes "Leave" if that category already exists, so filters don't split. */
  private async canonicalCategory(input: string) {
    const known = await this.categories();
    return known.find((c) => c.toLowerCase() === input.toLowerCase()) ?? input;
  }
}
