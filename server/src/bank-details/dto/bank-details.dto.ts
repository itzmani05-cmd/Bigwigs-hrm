import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { BankAccountType } from '../../../generated/prisma/client';

const trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

/** Spaces and dashes are common when copying an account number; strip them. */
const digitsOnly = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.replace(/[\s-]/g, '') : value,
  );

const upper = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.replace(/\s/g, '').toUpperCase() : value,
  );

export class RequestBankDetailsChangeDto {
  @trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  accountHolderName: string;

  @trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  bankName: string;

  @trim()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  branchName?: string;

  @digitsOnly()
  @IsString()
  @Matches(/^\d{9,18}$/, {
    message: 'Account number must be 9 to 18 digits',
  })
  accountNumber: string;

  @upper()
  @IsString()
  @Matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, {
    message: 'IFSC must look like HDFC0001234',
  })
  ifsc: string;

  @IsEnum(BankAccountType)
  accountType: BankAccountType;
}

export class DecideBankChangeDto {
  @trim()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}
