const DEFAULT_LIFETIME_MS = 24 * 60 * 60 * 1000;

const UNIT_MS: Record<string, number> = {
  s: 1000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
};

/**
 * Parses a lifetime such as "30m", "12h", "7d" or a bare number of seconds.
 * Returns the default (1 day) for anything else.
 */
export const parseLifetimeMs = (value: string | undefined): number => {
  const match = /^\s*(\d+)\s*([smhd])?\s*$/i.exec(value ?? '');
  if (!match) return DEFAULT_LIFETIME_MS;
  const amount = Number(match[1]);
  const unit = UNIT_MS[(match[2] ?? 's').toLowerCase()];
  return amount > 0 ? amount * unit : DEFAULT_LIFETIME_MS;
};

/**
 * One lifetime for the JWT, its stored session and the cookie, all driven by
 * JWT_EXPIRES_IN so they can never disagree.
 */
export const getSessionLifetimeMs = (): number =>
  parseLifetimeMs(process.env.JWT_EXPIRES_IN);
