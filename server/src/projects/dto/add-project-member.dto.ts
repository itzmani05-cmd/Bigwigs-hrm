import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ProjectMemberRole } from '../../../generated/prisma/client';

export class AddProjectMemberDto {
  @IsUUID('4')
  employeeId: string;

  @IsOptional()
  @IsEnum(ProjectMemberRole)
  role?: ProjectMemberRole;
}
