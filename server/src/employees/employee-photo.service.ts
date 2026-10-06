import { randomUUID } from 'crypto';
import { extname } from 'path';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { User } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import { SupabaseStorageService } from '../storage/supabase-storage.service';
import { EMPLOYEE_DOCUMENTS_BUCKET } from './documents.storage';

const isExternalUrl = (path: string) => /^https?:\/\//i.test(path);

// Signed photo URLs live for an hour; reuse one for 50 minutes so a page full
// of avatars doesn't re-sign every image on every load.
const SIGNED_URL_TTL_SECONDS = 60 * 60;
const SIGNED_URL_REUSE_MS = 50 * 60 * 1000;

@Injectable()
export class EmployeePhotoService {
  private readonly signedUrlCache = new Map<
    string,
    { url: string; reuseUntil: number }
  >();

  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
    private readonly storage: SupabaseStorageService,
  ) {}

  /** Where the browser should load the photo from, or null if there is none. */
  async getPhotoUrl(employeeId: string): Promise<string | null> {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { profilePhotoUrl: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');

    const path = employee.profilePhotoUrl;
    if (!path) return null;
    if (isExternalUrl(path)) return path;

    const cached = this.signedUrlCache.get(path);
    if (cached && cached.reuseUntil > Date.now()) return cached.url;

    const url = await this.storage.createSignedUrl(
      EMPLOYEE_DOCUMENTS_BUCKET(),
      path,
      SIGNED_URL_TTL_SECONDS,
    );
    this.signedUrlCache.set(path, {
      url,
      reuseUntil: Date.now() + SIGNED_URL_REUSE_MS,
    });
    return url;
  }

  async upload(employeeId: string, file: Express.Multer.File, actor: User) {
    const employee = await this.getEditable(employeeId, actor);

    // A fresh key per upload, so a changed photo is never served from a stale cache.
    const path = `${employeeId}/photo/${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    const bucket = EMPLOYEE_DOCUMENTS_BUCKET();
    await this.storage.upload(bucket, path, file.buffer, file.mimetype);

    try {
      await this.prisma.employee.update({
        where: { id: employeeId },
        data: { profilePhotoUrl: path, updatedBy: actor.id },
      });
    } catch (error) {
      await this.storage.remove(bucket, [path]);
      throw error;
    }
    await this.removeStoredPhoto(employee.profilePhotoUrl);
    return { profilePhotoUrl: path };
  }

  async remove(employeeId: string, actor: User) {
    const employee = await this.getEditable(employeeId, actor);
    await this.prisma.employee.update({
      where: { id: employeeId },
      data: { profilePhotoUrl: null, updatedBy: actor.id },
    });
    await this.removeStoredPhoto(employee.profilePhotoUrl);
  }

  /** People can change their own photo; anyone else needs employees:update. */
  private async getEditable(employeeId: string, actor: User) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { userId: true, profilePhotoUrl: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    if (employee.userId !== actor.id) {
      const permissions = await this.rbac.getUserPermissionKeys(actor.id);
      if (!permissions.has('employees:update')) {
        throw new ForbiddenException(
          'You do not have permission to change this photo',
        );
      }
    }
    return employee;
  }

  private async removeStoredPhoto(path: string | null) {
    if (!path || isExternalUrl(path)) return;
    this.signedUrlCache.delete(path);
    await this.storage.remove(EMPLOYEE_DOCUMENTS_BUCKET(), [path]);
  }
}
