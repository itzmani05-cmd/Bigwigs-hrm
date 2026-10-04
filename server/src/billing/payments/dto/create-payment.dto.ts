import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { InvoicePaymentMethod } from '../../../../generated/prisma/client';

export class PaymentAllocationDto {
  @IsUUID()
  invoiceId: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  amount: number;
}

export class CreatePaymentDto {
  @IsUUID()
  clientId: string;

  /** YYYY-MM-DD */
  @IsDateString()
  paymentDate: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(999_999_999_999)
  amount: number;

  @IsEnum(InvoicePaymentMethod)
  method: InvoicePaymentMethod;

  /** A payment is recorded as COMPLETED unless it is still clearing (e.g. a cheque). */
  @IsOptional()
  @IsIn(['PENDING', 'COMPLETED'])
  status?: 'PENDING' | 'COMPLETED';

  /** UTR, UPI reference, cheque number… */
  @IsOptional()
  @IsString()
  @MaxLength(150)
  referenceNo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  notes?: string;

  /**
   * How the amount is split across the client's invoices. The sum may be
   * less than `amount`; the rest stays unallocated (an advance).
   */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200)
  @ValidateNested({ each: true })
  @Type(() => PaymentAllocationDto)
  allocations?: PaymentAllocationDto[];

  /**
   * When no `allocations` are given, apply the amount to the client's open
   * invoices oldest due date first.
   */
  @IsOptional()
  @IsBoolean()
  autoAllocate?: boolean;
}
