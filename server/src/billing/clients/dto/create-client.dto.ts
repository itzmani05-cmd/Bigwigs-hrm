import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ClientStatus } from '../../../../generated/prisma/client';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** Indian GSTIN: 2-digit state code, PAN, entity number, 'Z', checksum. */
export const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export class CreateClientDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  name: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(150)
  contactPerson?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  contactRole?: string;

  @IsOptional()
  @Transform(trim)
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(30)
  phone?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(255)
  website?: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toUpperCase() || null : value,
  )
  @Matches(GSTIN_PATTERN, {
    message: 'gstin must be a valid 15-character GSTIN',
  })
  gstin?: string | null;

  @IsOptional()
  @IsUUID()
  industryId?: string | null;

  @IsOptional()
  @IsEnum(ClientStatus)
  status?: ClientStatus;

  @IsOptional()
  @IsString()
  billingAddressLine1?: string;

  @IsOptional()
  @IsString()
  billingAddressLine2?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  billingCity?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  billingState?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  billingCountry?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(20)
  billingPostalCode?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
