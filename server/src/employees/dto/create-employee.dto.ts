import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { EmploymentType } from '../../../generated/prisma/client';

export class CreateEmployeeDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @MinLength(2)
  employeeCode: string;

  @IsString()
  @MinLength(1)
  firstName: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  displayName?: string;

  @IsOptional()
  @IsUUID('4')
  departmentId?: string;

  @IsOptional()
  @IsUUID('4')
  designationId?: string;

  @IsOptional()
  @IsUUID('4')
  shiftId?: string;

  @IsOptional()
  @IsEnum(EmploymentType)
  employmentType?: EmploymentType;

  @IsDateString()
  joiningDate: string;

  @IsOptional()
  @IsUUID('4')
  reportingManagerId?: string;

  @IsOptional()
  @IsString()
  workLocation?: string;

  /**
   * Role to grant the new account (e.g. Project Manager, Team Leader, HR).
   * Defaults to the "Employee" role when omitted.
   */
  @IsOptional()
  @IsUUID('4')
  roleId?: string;
}
