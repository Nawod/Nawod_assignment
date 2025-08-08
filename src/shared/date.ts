/**
 * Date utilities used across the app.
 */

/**
 * Format a Date as YYYY-MM-DD.
 */
export function formatAsYyyyMmDd(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns a new Date that is N days before the provided date (default: now).
 */
export function daysAgo(numDays: number, from: Date = new Date()): Date {
  const msPerDay = 24 * 60 * 60 * 1000;
  return new Date(from.getTime() - numDays * msPerDay);
}


