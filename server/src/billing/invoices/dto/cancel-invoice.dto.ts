import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CancelInvoiceDto {
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  reason?: string;
}
