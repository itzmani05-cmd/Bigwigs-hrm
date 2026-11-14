import {
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class AssignShiftDto {
  @IsUUID('4')
  shiftId!: string;

  /** First day on the shift (YYYY-MM-DD). Cannot be in the past. */
  @IsDateString({ strict: true })
  effectiveFrom!: string;

  /** Last day on the shift; leave empty to keep it until changed. */
  @IsOptional()
  @IsDateString({ strict: true })
  effectiveTo?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
