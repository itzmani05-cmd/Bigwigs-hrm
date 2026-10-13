import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { LoginDto } from './login.dto';
import { RegisterDto } from './register.dto';
import { ResetPasswordDto } from './reset-password.dto';

const pipe = new ValidationPipe({ whitelist: true, transform: true });
const validate = <T>(metatype: new () => T, value: object) =>
  pipe.transform(value, { type: 'body', metatype }) as Promise<T>;

describe('auth DTOs', () => {
  it('trims and lowercases emails', async () => {
    const dto = await validate(LoginDto, {
      email: '  Jane@Company.COM ',
      password: 'x',
    });
    expect(dto.email).toBe('jane@company.com');
  });

  it('trims the full name and rejects a blank one', async () => {
    const ok = await validate(RegisterDto, {
      fullName: '  Jane Doe ',
      email: 'jane@company.com',
      password: 'Password1',
    });
    expect(ok.fullName).toBe('Jane Doe');

    await expect(
      validate(RegisterDto, {
        fullName: '   ',
        email: 'jane@company.com',
        password: 'Password1',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it.each([
    ['too short', 'Pass1'],
    ['no number', 'Passwordonly'],
    ['no letter', '12345678'],
    ['too long', 'a1'.repeat(40)],
  ])('rejects a new password that is %s', async (_label, password) => {
    await expect(
      validate(ResetPasswordDto, { token: 't', password }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('accepts a valid new password', async () => {
    const dto = await validate(ResetPasswordDto, {
      token: 't',
      password: 'NewPassword1!',
    });
    expect(dto.password).toBe('NewPassword1!');
  });
});
