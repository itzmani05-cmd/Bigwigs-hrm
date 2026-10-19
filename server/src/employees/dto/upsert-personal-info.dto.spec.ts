import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpsertPersonalInfoDto } from './upsert-personal-info.dto';

const check = async (panNumber: unknown) => {
  const dto = plainToInstance(UpsertPersonalInfoDto, { panNumber });
  return { dto, errors: await validate(dto) };
};

describe('UpsertPersonalInfoDto PAN', () => {
  it('accepts a valid PAN and normalises case and spaces', async () => {
    const { dto, errors } = await check(' abcde 1234f ');
    expect(errors).toHaveLength(0);
    expect(dto.panNumber).toBe('ABCDE1234F');
  });

  it('rejects a malformed PAN', async () => {
    const { errors } = await check('ABCDE12345');
    expect(errors).toHaveLength(1);
  });

  it('treats an empty value as clearing the PAN', async () => {
    const { dto, errors } = await check('  ');
    expect(errors).toHaveLength(0);
    expect(dto.panNumber).toBeNull();
  });
});
