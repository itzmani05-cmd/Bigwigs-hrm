import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { UpdateEmployeeDto } from './update-employee.dto';

// Same options as the global pipe in main.ts.
const pipe = new ValidationPipe({ whitelist: true, transform: true });
const validate = (body: Record<string, unknown>) =>
  pipe.transform(body, { type: 'body', metatype: UpdateEmployeeDto });

describe('UpdateEmployeeDto', () => {
  it('strips profilePhotoUrl, which only the photo upload may set', async () => {
    // Otherwise an editor could point a photo at another employee's private
    // document, and the photo endpoint would sign it for everyone.
    const dto = (await validate({
      firstName: 'Priya',
      profilePhotoUrl: 'emp-2/secret-passport.pdf',
    })) as Record<string, unknown>;

    expect(dto.firstName).toBe('Priya');
    expect(dto).not.toHaveProperty('profilePhotoUrl');
  });

  it('accepts null to clear optional fields', async () => {
    const dto = await validate({
      departmentId: null,
      reportingManagerId: null,
      exitDate: null,
      lastName: null,
    });

    expect(dto).toMatchObject({
      departmentId: null,
      reportingManagerId: null,
      exitDate: null,
      lastName: null,
    });
  });

  it('rejects an empty first name and malformed ids', async () => {
    await expect(validate({ firstName: '' })).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(
      validate({ reportingManagerId: 'not-a-uuid' }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
