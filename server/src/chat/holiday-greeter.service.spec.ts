import {
  HolidayGreeterService,
  holidayGreeting,
} from './holiday-greeter.service';

describe('holidayGreeting', () => {
  it('uses a festival emoji when it knows one', () => {
    expect(holidayGreeting('Diwali')).toBe('🪔 Happy Diwali to all!');
  });

  it('falls back to a generic emoji', () => {
    expect(holidayGreeting('Founders Day')).toBe(
      '🎉 Happy Founders Day to all!',
    );
  });
});

describe('HolidayGreeterService', () => {
  const build = (holidays: Array<{ name: string }>) => {
    const findMany = jest.fn().mockResolvedValue(holidays);
    const announce = jest.fn().mockResolvedValue(true);
    const service = new HolidayGreeterService(
      { holiday: { findMany } } as never,
      { announce } as never,
    );
    return { service, findMany, announce };
  };

  it('posts one greeting per holiday today', async () => {
    const { service, announce } = build([{ name: 'Diwali' }]);
    expect(await service.greetToday(new Date('2026-11-08T05:00:00Z'))).toBe(1);
    expect(announce).toHaveBeenCalledWith(
      '🪔 Happy Diwali to all!',
      expect.any(Date),
    );
  });

  it('looks up the company-calendar date, not the UTC one', async () => {
    // 20:00 UTC on the 7th is already the 8th in Asia/Kolkata.
    const { service, findMany } = build([]);
    await service.greetToday(new Date('2026-11-07T20:00:00Z'));
    expect(findMany.mock.calls[0][0].where.holidayDate).toEqual(
      new Date('2026-11-08T00:00:00.000Z'),
    );
  });

  it('counts only greetings actually posted', async () => {
    const { service, announce } = build([{ name: 'Diwali' }]);
    announce.mockResolvedValue(false);
    expect(await service.greetToday()).toBe(0);
  });
});
