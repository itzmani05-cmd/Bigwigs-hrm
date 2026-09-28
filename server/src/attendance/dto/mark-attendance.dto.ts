import {
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';

/**
 * Lets an HR/admin user record attendance for an employee who forgot to
 * check in (and optionally out). The attendance day is derived from
 * `checkInAt` in the company timezone.
 */
export class MarkAttendanceDto {
  @IsUUID('4')
  employeeId!: string;

  @IsDateString()
  checkInAt!: string;

  @IsOptional()
  @IsDateString()
  checkOutAt?: string;

  @IsString()
  @MinLength(3)
  reason!: string;
}
