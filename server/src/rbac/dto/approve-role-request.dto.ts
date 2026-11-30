import {
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';
import { TrimString } from '../../auth/dto/transforms';

export class ApproveRoleRequestDto {
  /** Role to grant. Needed only when the user did not request one at sign up. */
  @IsOptional()
  @IsUUID('4')
  roleId?: string;

  /** Both are needed when the user has no employee profile yet, which approval creates. */
  @IsOptional()
  @TrimString()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  employeeCode?: string;

  @IsOptional()
  @IsDateString()
  joiningDate?: string;
}
