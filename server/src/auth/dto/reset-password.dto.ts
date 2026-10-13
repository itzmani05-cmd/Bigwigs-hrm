import { IsNotEmpty, IsString } from 'class-validator';
import { IsNewPassword } from './transforms';

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  token: string;

  @IsNewPassword()
  password: string;
}
