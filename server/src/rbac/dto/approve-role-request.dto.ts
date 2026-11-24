import { IsOptional, IsUUID } from 'class-validator';

export class ApproveRoleRequestDto {
  /** Role to grant. Needed only when the user did not request one at sign up. */
  @IsOptional()
  @IsUUID('4')
  roleId?: string;
}
