import { IsEnum, IsIn, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { ClientStatus } from '../../../../generated/prisma/client';

export const CLIENT_SORT_FIELDS = ['name', 'createdAt'] as const;

export class QueryClientsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(ClientStatus)
  status?: ClientStatus;

  @IsOptional()
  @IsUUID()
  industryId?: string;

  /** Matches billing city or state, e.g. "Chennai". */
  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsIn(CLIENT_SORT_FIELDS)
  sortBy?: (typeof CLIENT_SORT_FIELDS)[number];

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';
}
