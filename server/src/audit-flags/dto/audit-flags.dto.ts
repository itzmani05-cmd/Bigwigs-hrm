import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsIn,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import {
  AuditFlagPriority,
  AuditFlagStatus,
  AuditFlagType,
} from '../../../generated/prisma/client';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class QueryAuditFlagsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(AuditFlagType)
  flagType?: AuditFlagType;

  @IsOptional()
  @IsEnum(AuditFlagPriority)
  priority?: AuditFlagPriority;

  @IsOptional()
  @IsEnum(AuditFlagStatus)
  status?: AuditFlagStatus;

  @IsOptional()
  @IsUUID()
  departmentId?: string;

  @IsOptional()
  @IsUUID()
  employeeId?: string;

  @IsOptional()
  @IsUUID()
  assigneeId?: string;

  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @IsOptional()
  @IsDateString()
  toDate?: string;
}

export class UpdateAuditFlagStatusDto {
  @IsIn(['OPEN', 'UNDER_REVIEW'])
  status: 'OPEN' | 'UNDER_REVIEW';
}

export class ResolveAuditFlagDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  resolutionType: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  note?: string;
}

export class DismissAuditFlagDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  reason: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  note?: string;
}

export class AssignAuditFlagDto {
  @ValidateIf((dto: AssignAuditFlagDto) => dto.assigneeUserId !== null)
  @IsUUID()
  assigneeUserId: string | null;
}

export class RunAuditScanDto {
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @IsOptional()
  @IsDateString()
  toDate?: string;
}
