import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { EmploymentType } from '../../../generated/prisma/client';

/**
 * Optional fields may be sent as null to clear them. The profile photo is
 * not editable here — it goes through POST /employees/:id/photo, which
 * stores a key the server generated itself.
 */
export class UpdateEmployeeDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string | null;

  @IsOptional()
  @IsString()
  displayName?: string | null;

  @IsOptional()
  @IsUUID('4')
  departmentId?: string | null;

  @IsOptional()
  @IsUUID('4')
  designationId?: string | null;

  @IsOptional()
  @IsUUID('4')
  shiftId?: string | null;

  @IsOptional()
  @IsEnum(EmploymentType)
  employmentType?: EmploymentType | null;

  @IsOptional()
  @IsDateString()
  exitDate?: string | null;

  @IsOptional()
  @IsUUID('4')
  reportingManagerId?: string | null;

  @IsOptional()
  @IsString()
  workLocation?: string | null;
}
