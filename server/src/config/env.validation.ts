import { plainToInstance } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  validateSync,
} from 'class-validator';

const WEAK_JWT_SECRETS = new Set([
  'change-me',
  'changeme',
  'secret',
  'password',
  'jwt-secret',
  'jwt_secret',
  'your-secret-key',
  'supersecret',
]);

class EnvironmentVariables {
  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;

  @IsString()
  @IsNotEmpty()
  DIRECT_URL!: string;

  @IsString()
  @MinLength(32, {
    message: 'JWT_SECRET must be at least 32 characters long',
  })
  JWT_SECRET!: string;

  @IsOptional()
  @IsString()
  JWT_EXPIRES_IN?: string;

  @IsOptional()
  @IsString()
  CLIENT_URL?: string;
}

export function validateEnv(
  config: Record<string, unknown>,
): EnvironmentVariables {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const messages = errors
      .flatMap((error) => Object.values(error.constraints ?? {}))
      .join('\n  - ');
    throw new Error(`Invalid environment configuration:\n  - ${messages}`);
  }

  if (WEAK_JWT_SECRETS.has(validatedConfig.JWT_SECRET.trim().toLowerCase())) {
    throw new Error(
      'JWT_SECRET is set to a known placeholder value. Set a strong, random ' +
        'secret (e.g. `openssl rand -base64 48`) before starting the server.',
    );
  }

  return validatedConfig;
}
