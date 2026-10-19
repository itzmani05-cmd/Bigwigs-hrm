import { Type } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { TaxRegime } from '../../../generated/prisma/client';
import { MAX_ANNUAL_AMOUNT } from './limits';

const FY_PATTERN = /^\d{4}-\d{4}$/;
const FY_MESSAGE = 'financialYear must be in the form YYYY-YYYY';

const Amount = () => (target: object, key: string) => {
  IsOptional()(target, key);
  Type(() => Number)(target, key);
  IsNumber({ maxDecimalPlaces: 2 })(target, key);
  Min(0)(target, key);
  Max(MAX_ANNUAL_AMOUNT)(target, key);
};

export class FinancialYearQueryDto {
  @IsOptional()
  @Matches(FY_PATTERN, { message: FY_MESSAGE })
  financialYear?: string;
}

export class QueryTaxDeclarationsDto extends PaginationQueryDto {
  @IsOptional()
  @Matches(FY_PATTERN, { message: FY_MESSAGE })
  financialYear?: string;

  @IsOptional()
  @IsIn(['NOT_SUBMITTED', 'DRAFT', 'SUBMITTED', 'VERIFIED', 'REJECTED'])
  status?: 'NOT_SUBMITTED' | 'DRAFT' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED';

  @IsOptional()
  @IsEnum(TaxRegime)
  regime?: TaxRegime;

  @IsOptional()
  @IsUUID()
  departmentId?: string;
}

export class SaveTaxDeclarationDto {
  @Matches(FY_PATTERN, { message: FY_MESSAGE })
  financialYear!: string;

  @IsEnum(TaxRegime)
  taxRegime!: TaxRegime;

  /** Annual rent paid, for the HRA exemption (old regime). */
  @Amount() rentPaid?: number;
  /** Section 24(b), capped at ₹2,00,000. */
  @Amount() homeLoanInterest?: number;
  /** Section 80C investments (PPF, ELSS, …), capped with PF and premiums at ₹1,50,000. */
  @Amount() investments?: number;
  /** Life insurance premiums, counted under 80C. */
  @Amount() insurancePremium?: number;
  /** Section 80D health insurance, capped at ₹25,000. */
  @Amount() medicalInsurance?: number;
  @Amount() otherDeductions?: number;
  @Amount() otherExemptions?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}

export class SubmitTaxDeclarationDto {
  @Matches(FY_PATTERN, { message: FY_MESSAGE })
  financialYear!: string;
}

export class RejectTaxDeclarationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason!: string;
}
