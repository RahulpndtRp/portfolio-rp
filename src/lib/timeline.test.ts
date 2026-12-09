import { describe, expect, it } from 'vitest';
import { NOW_CLEARANCE_MONTHS, yearTicks } from './timeline';

const m = (year: number, month: number) => year * 12 + month; // month 0 = January

describe('yearTicks', () => {
  const first = m(2017, 7); // August 2017 (the B.Tech start)

  it('ticks every January from the first full year on', () => {
    // Built in December 2026: the bar ends after December (last is exclusive).
    expect(yearTicks(first, m(2026, 11) + 1)).toEqual([2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]);
  });

  it('drops a tick that would collide with "Now" when built in January', () => {
    const ticks = yearTicks(first, m(2027, 0) + 1);
    expect(ticks).not.toContain(2027);
    expect(ticks.at(-1)).toBe(2026);
  });

  it('keeps every tick more than the clearance away from the end', () => {
    for (let month = 0; month < 12; month++) {
      const last = m(2027, month) + 1;
      for (const y of yearTicks(first, last)) expect(last - y * 12).toBeGreaterThan(NOW_CLEARANCE_MONTHS);
    }
    // Far enough into the year, that January's tick comes back.
    expect(yearTicks(first, m(2027, 6) + 1)).toContain(2027);
  });
});
