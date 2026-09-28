import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { Priority } from '../../../generated/prisma/client';

export class QueryTasksDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;

  @IsOptional()
  @IsUUID('4')
  groupId?: string;

  @IsOptional()
  @IsUUID('4')
  assigneeId?: string;
}
