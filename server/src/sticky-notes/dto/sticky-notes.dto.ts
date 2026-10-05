import { PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { StickyNoteColor } from '../../../generated/prisma/client';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export const MAX_IMPORT = 100;

export class CreateStickyNoteDto {
  @Transform(trim)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  title: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(5000)
  body?: string;

  @IsOptional()
  @IsEnum(StickyNoteColor)
  color?: StickyNoteColor;

  @IsOptional()
  @IsBoolean()
  isPinned?: boolean;
}

export class UpdateStickyNoteDto extends PartialType(CreateStickyNoteDto) {
  @IsOptional()
  @IsBoolean()
  isArchived?: boolean;
}

export class QueryStickyNotesDto {
  @IsOptional()
  @Transform(
    ({ value }: { value: unknown }) => value === true || value === 'true',
  )
  @IsBoolean()
  archived?: boolean;
}

export class ImportStickyNoteDto extends UpdateStickyNoteDto {
  @Transform(trim)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  declare title: string;
}

export class ImportStickyNotesDto {
  @IsArray()
  @ArrayMaxSize(MAX_IMPORT)
  @ValidateNested({ each: true })
  @Type(() => ImportStickyNoteDto)
  notes: ImportStickyNoteDto[];
}
