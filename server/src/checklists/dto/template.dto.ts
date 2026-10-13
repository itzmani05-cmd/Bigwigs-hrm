import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export const ASSIGNEE_ROLES = ['HR', 'IT', 'MANAGER', 'EMPLOYEE', 'FINANCE'];

export class TemplateItemDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsIn(['MANUAL', 'AUTO'])
  kind: 'MANUAL' | 'AUTO';

  @IsOptional()
  @IsString()
  @MaxLength(60)
  autoCheckKey?: string;

  @IsOptional()
  @IsIn(ASSIGNEE_ROLES)
  assigneeRole?: string;

  /** Days after the joining date (onboarding) or last working day (offboarding). */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(-365)
  @Max(365)
  dueOffsetDays?: number;

  @IsBoolean()
  isRequired: boolean;
}

export class ReplaceTemplateItemsDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(40)
  @ValidateNested({ each: true })
  @Type(() => TemplateItemDto)
  items: TemplateItemDto[];
}
