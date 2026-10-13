import { IsEmail } from 'class-validator';
import { NormalizeEmail } from './transforms';

export class ForgotPasswordDto {
  @NormalizeEmail()
  @IsEmail()
  email: string;
}
