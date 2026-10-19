import { OmitType, PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { upperCode } from './transforms';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { SalaryCalculationType } from '../../../generated/prisma/client';
import { MAX_MONTHLY_AMOUNT } from './limits';

export class StructureComponentDto {
  @IsUUID()
  componentId!: string;

  @IsEnum(SalaryCalculationType)
  calculation!: SalaryCalculationType;

  /** The base SalaryComponent's id, for PERCENTAGE_OF_COMPONENT. */
  @IsOptional()
  @IsUUID()
  baseComponentId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  fixedAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(100)
  percentage?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  displayOrder?: number;
}

export class CreateSalaryStructureDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name!: string;

  @IsString()
  @Matches(/^[A-Za-z0-9_-]+$/, {
    message: 'code may only contain letters, numbers, dashes and underscores',
  })
  @MaxLength(50)
  @Transform(upperCode)
  code!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsDateString()
  effectiveFrom!: string;

  @IsOptional()
  @IsDateString()
  effectiveTo?: string | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => StructureComponentDto)
  components!: StructureComponentDto[];
}

export class UpdateSalaryStructureDto extends PartialType(
  OmitType(CreateSalaryStructureDto, ['components'] as const),
) {
  /** When present, replaces the structure's components entirely. */
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => StructureComponentDto)
  components?: StructureComponentDto[];
}

export class QuerySalaryStructuresDto extends PaginationQueryDto {
  @IsOptional()
  @IsIn(['ACTIVE', 'INACTIVE'])
  status?: 'ACTIVE' | 'INACTIVE';
}

export class PreviewSalaryDto {
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  monthlyGross!: number;
}
