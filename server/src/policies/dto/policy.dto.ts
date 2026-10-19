import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

/** Multipart form fields sent alongside the uploaded `file`. */
export class CreatePolicyDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(200)
  title!: string;

  /** e.g. "Leave", "Overtime", "Shift". Free text so HR can add their own. */
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Category is required' })
  @MaxLength(100)
  category!: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  description?: string;
}

/** Every field is optional; send a `file` to replace the stored document. */
export class UpdatePolicyDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'Title cannot be empty' })
  @MaxLength(200)
  title?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'Category cannot be empty' })
  @MaxLength(100)
  category?: string;

  /** An empty string clears the description. */
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  description?: string;
}

export class QueryPoliciesDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  category?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;
}
