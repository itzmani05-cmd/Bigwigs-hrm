import { PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { upperCode } from './transforms';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { SalaryComponentType } from '../../../generated/prisma/client';

export class CreateSalaryComponentDto {
  @IsString()
  @Matches(/^[A-Za-z0-9_]+$/, {
    message: 'code may only contain letters, numbers and underscores',
  })
  @MaxLength(50)
  @Transform(upperCode)
  code!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsEnum(SalaryComponentType)
  type!: SalaryComponentType;

  @IsOptional() @IsBoolean() taxable?: boolean;
  @IsOptional() @IsBoolean() pfApplicable?: boolean;
  @IsOptional() @IsBoolean() esiApplicable?: boolean;
  @IsOptional() @IsBoolean() professionalTaxable?: boolean;
  @IsOptional() @IsBoolean() tdsApplicable?: boolean;
  @IsOptional() @IsBoolean() lopApplicable?: boolean;
  @IsOptional() @IsBoolean() isRecurring?: boolean;
  @IsOptional() @IsBoolean() isActive?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}

export class UpdateSalaryComponentDto extends PartialType(
  CreateSalaryComponentDto,
) {}

export class QuerySalaryComponentsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(SalaryComponentType)
  type?: SalaryComponentType;

  @IsOptional()
  @IsIn(['true', 'false'])
  active?: 'true' | 'false';
}
