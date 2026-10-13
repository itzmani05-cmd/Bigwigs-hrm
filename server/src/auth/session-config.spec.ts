import { parseLifetimeMs } from './session-config';

describe('parseLifetimeMs', () => {
  it('parses units and bare seconds', () => {
    expect(parseLifetimeMs('30m')).toBe(30 * 60_000);
    expect(parseLifetimeMs('12h')).toBe(12 * 3_600_000);
    expect(parseLifetimeMs('7d')).toBe(7 * 86_400_000);
    expect(parseLifetimeMs('90')).toBe(90_000);
  });

  it('falls back to one day', () => {
    expect(parseLifetimeMs(undefined)).toBe(86_400_000);
    expect(parseLifetimeMs('soon')).toBe(86_400_000);
    expect(parseLifetimeMs('0h')).toBe(86_400_000);
  });
});
