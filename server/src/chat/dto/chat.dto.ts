import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

const trimEnds = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class MessageBodyDto {
  @Transform(trimEnds)
  @IsString()
  @MinLength(1)
  @MaxLength(4000)
  body: string;
}

export class QueryMessagesDto {
  @IsOptional()
  @IsUUID()
  before?: string;

  @IsOptional()
  @IsUUID()
  after?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 50;
}
