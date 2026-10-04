import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  InvoicePaymentMethod,
  InvoicePaymentStatus,
} from '../../../../generated/prisma/client';
import { PaymentAllocationDto } from './create-payment.dto';

export class UpdatePaymentDto {
  @IsOptional()
  @IsDateString()
  paymentDate?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(999_999_999_999)
  amount?: number;

  @IsOptional()
  @IsEnum(InvoicePaymentMethod)
  method?: InvoicePaymentMethod;

  /**
   * PENDING → COMPLETED (cleared) or FAILED (bounced); COMPLETED → REVERSED
   * (refund/chargeback). FAILED and REVERSED are final.
   */
  @IsOptional()
  @IsEnum(InvoicePaymentStatus)
  status?: InvoicePaymentStatus;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  referenceNo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  notes?: string;

  /** Replaces the payment's allocations entirely. */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200)
  @ValidateNested({ each: true })
  @Type(() => PaymentAllocationDto)
  allocations?: PaymentAllocationDto[];
}
