import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { IsNewPassword, NormalizeEmail, TrimString } from './transforms';

export class RegisterDto {
  @TrimString()
  @IsString()
  @IsNotEmpty({ message: 'fullName should not be empty' })
  @MaxLength(120)
  fullName: string;

  @NormalizeEmail()
  @IsEmail()
  email: string;

  @IsNewPassword()
  password: string;

  /** Role the user would like. Granted only after an admin approves it. */
  @IsOptional()
  @IsUUID('4')
  requestedRoleId?: string;
}
