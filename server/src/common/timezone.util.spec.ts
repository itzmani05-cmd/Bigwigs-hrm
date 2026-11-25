import { companyTodayKey } from './timezone.util';
describe('companyTodayKey', () => {
  it('is already the next day in India while UTC is still on the previous one', () => {
    // 18:31 UTC is 00:01 in Asia/Kolkata.
    expect(companyTodayKey(new Date('2026-11-25T18:31:00.000Z'))).toBe(
      '2026-11-26',
    );
    expect(companyTodayKey(new Date('2026-11-25T18:29:00.000Z'))).toBe(
      '2026-11-25',
    );
  });
});
