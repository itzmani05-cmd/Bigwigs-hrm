import { IsIn, IsOptional, IsUUID } from 'class-validator';

export const PROJECT_MEMBER_ROLES = [
  'OWNER',
  'MANAGER',
  'MEMBER',
  'VIEWER',
] as const;

export class AddProjectMemberDto {
  @IsUUID('4')
  employeeId: string;

  @IsOptional()
  @IsIn(PROJECT_MEMBER_ROLES)
  role?: string;
}
