/** Months a year tick must stay clear of the bar's end, where the "Now" label sits (~60px on the 1120px bar). */
export const NOW_CLEARANCE_MONTHS = 6;

/**
 * Years whose January falls on the bar, from month index `first` (inclusive) to `last` (exclusive), as
 * `year * 12 + month`. Ticks within `clearance` months of the end are dropped so none collides with "Now"
 * (e.g. a build in January would otherwise put that year's tick right under it).
 */
export function yearTicks(first: number, last: number, clearance = NOW_CLEARANCE_MONTHS): number[] {
  const years: number[] = [];
  for (let y = Math.ceil(first / 12); y * 12 < last; y++) {
    if (last - y * 12 > clearance) years.push(y);
  }
  return years;
}
