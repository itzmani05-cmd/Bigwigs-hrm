import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { notFound, rethrowIfDuplicate } from '../billing.util';
import type {
  CreateClientIndustryDto,
  UpdateClientIndustryDto,
} from './dto/client-industry.dto';

@Injectable()
export class ClientIndustriesService {
  constructor(private readonly prisma: PrismaService) {}

  list(includeInactive = false) {
    return this.prisma.clientIndustry.findMany({
      where: includeInactive ? undefined : { isActive: true },
      orderBy: { name: 'asc' },
      include: { _count: { select: { clients: true } } },
    });
  }

  async create(dto: CreateClientIndustryDto) {
    try {
      return await this.prisma.clientIndustry.create({
        data: {
          name: dto.name,
          label: dto.label || dto.name,
          isActive: dto.isActive,
        },
      });
    } catch (error) {
      return rethrowIfDuplicate(error, `Industry "${dto.name}" already exists`);
    }
  }

  async update(id: string, dto: UpdateClientIndustryDto) {
    await this.assertExists(id);
    try {
      return await this.prisma.clientIndustry.update({
        where: { id },
        data: { name: dto.name, label: dto.label, isActive: dto.isActive },
      });
    } catch (error) {
      return rethrowIfDuplicate(error, `Industry "${dto.name}" already exists`);
    }
  }

  async remove(id: string) {
    await this.assertExists(id);
    // clients.industry_id is ON DELETE SET NULL, so a plain delete would
    // silently strip the industry from every client; refuse instead.
    const inUse = await this.prisma.client.count({ where: { industryId: id } });
    if (inUse > 0) {
      throw new ConflictException(
        `This industry is used by ${inUse} client(s). Deactivate it instead of deleting it.`,
      );
    }
    await this.prisma.clientIndustry.delete({ where: { id } });
  }

  private async assertExists(id: string) {
    const found = await this.prisma.clientIndustry.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!found) throw notFound('Industry');
  }
}
