import { Transform } from 'class-transformer';
import { IsEnum, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class UpdateChecklistItemDto {
  @IsIn(['PENDING', 'DONE', 'SKIPPED', 'BLOCKED'])
  status: 'PENDING' | 'DONE' | 'SKIPPED' | 'BLOCKED';

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  note?: string;
}

export class ChecklistTypeParamDto {
  @IsEnum({ ONBOARDING: 'ONBOARDING', OFFBOARDING: 'OFFBOARDING' })
  type: 'ONBOARDING' | 'OFFBOARDING';
}
