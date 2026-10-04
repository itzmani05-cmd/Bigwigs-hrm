import {
  IsDateString,
  IsEnum,
  IsIn,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import {
  InvoicePaymentMethod,
  InvoicePaymentStatus,
} from '../../../../generated/prisma/client';

export const PAYMENT_SORT_FIELDS = [
  'paymentDate',
  'amount',
  'paymentNo',
  'createdAt',
] as const;

export class QueryPaymentsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(InvoicePaymentStatus)
  status?: InvoicePaymentStatus;

  @IsOptional()
  @IsEnum(InvoicePaymentMethod)
  method?: InvoicePaymentMethod;

  @IsOptional()
  @IsUUID()
  clientId?: string;

  @IsOptional()
  @IsUUID()
  invoiceId?: string;

  /** Payment date range, inclusive (YYYY-MM-DD). */
  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;

  @IsOptional()
  @IsIn(PAYMENT_SORT_FIELDS)
  sortBy?: (typeof PAYMENT_SORT_FIELDS)[number];

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';
}
