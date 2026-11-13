import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';

/** Roles that may change the project's sheet; Viewers can only read it. */
const EDIT_ROLES = ['OWNER', 'MANAGER', 'MEMBER'];

/**
 * The project's one shared sheet. Everyone on the project reads the same copy; saving is
 * checked against `version`, so two people editing at once cannot silently overwrite each
 * other: the second save is rejected and that person is asked to reload.
 */
@Injectable()
export class ProjectSheetService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  private async canEdit(projectId: string, userId: string) {
    try {
      await this.access.assertRole(projectId, userId, EDIT_ROLES);
      return true;
    } catch {
      return false;
    }
  }

  async get(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);
    const [sheet, canEdit] = await Promise.all([
      this.prisma.projectSheet.findUnique({ where: { projectId } }),
      this.canEdit(projectId, userId),
    ]);
    const editor = sheet?.updatedBy
      ? await this.prisma.user.findUnique({
          where: { id: sheet.updatedBy },
          select: { fullName: true },
        })
      : null;
    return {
      data: sheet?.data ?? null,
      version: sheet?.version ?? 0,
      updatedAt: sheet?.updatedAt ?? null,
      updatedByName: editor?.fullName ?? null,
      canEdit,
    };
  }

  async save(
    projectId: string,
    userId: string,
    baseVersion: number,
    data: Record<string, unknown>,
  ) {
    await this.access.assertRole(projectId, userId, EDIT_ROLES);
    const json = data as Prisma.InputJsonValue;

    if (baseVersion === 0) {
      try {
        const created = await this.prisma.projectSheet.create({
          data: { projectId, data: json, version: 1, updatedBy: userId },
        });
        return { version: created.version, updatedAt: created.updatedAt };
      } catch (error) {
        // A sheet appeared in the meantime (someone else saved first).
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === 'P2002'
        ) {
          throw await this.conflict(projectId);
        }
        throw error;
      }
    }

    const result = await this.prisma.projectSheet.updateMany({
      where: { projectId, version: baseVersion },
      data: { data: json, version: { increment: 1 }, updatedBy: userId },
    });
    if (result.count === 0) throw await this.conflict(projectId);

    const saved = await this.prisma.projectSheet.findUniqueOrThrow({
      where: { projectId },
      select: { version: true, updatedAt: true },
    });
    return { version: saved.version, updatedAt: saved.updatedAt };
  }

  private async conflict(projectId: string) {
    const current = await this.prisma.projectSheet.findUnique({
      where: { projectId },
      select: { version: true },
    });
    return new ConflictException({
      message:
        'Someone else changed this sheet. Reload to see their changes before editing.',
      currentVersion: current?.version ?? 0,
    });
  }
}
