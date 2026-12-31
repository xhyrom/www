// SPDX-License-Identifier: AGPL-3.0-or-later

export function newYearAt(now: Date) {
  const year = now.getUTCFullYear();

  // Midnight reaches Kiritimati (UTC+14) and then Baker and Howland (UTC-12).
  const end = Date.UTC(year, 0, 1, 12);
  if (now.getTime() < end) return { year, nextChange: end };

  const start = Date.UTC(year, 11, 31, 10);
  if (now.getTime() < start) return { year: null, nextChange: start };

  return { year: year + 1, nextChange: Date.UTC(year + 1, 0, 1, 12) };
}
