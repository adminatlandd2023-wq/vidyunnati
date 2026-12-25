export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const WINDOW_MS = 60 * 60 * 1000;
export const EMAIL_REQUEST_LIMIT = 3;
export const IP_REQUEST_LIMIT = 10;

export function nextWindow(record, now, limit) {
  const start = typeof record?.windowStart === 'number' ? record.windowStart : 0;
  const count = typeof record?.count === 'number' ? record.count : 0;
  if (now - start >= WINDOW_MS) return { windowStart: now, count: 1, allowed: true };
  if (count >= limit) return { windowStart: start, count, allowed: false };
  return { windowStart: start, count: count + 1, allowed: true };
}
