// Date helpers tied to the Turkey timezone (Europe/Istanbul, UTC+3, no DST since 2016).
// DB timestamps are stored in UTC, so "today" must be computed as the UTC range that
// corresponds to the current TR-local day. Otherwise users in TR see leads/appointments
// from the wrong calendar day after 21:00 UTC.

const TR_OFFSET_HOURS = 3;
const TR_OFFSET_MS = TR_OFFSET_HOURS * 60 * 60 * 1000;

/** UTC range [start, end) that covers the current TR-local calendar day. */
export function getTRTodayRange(): { start: Date; end: Date } {
  const now = new Date();
  const trNow = new Date(now.getTime() + TR_OFFSET_MS);
  const y = trNow.getUTCFullYear();
  const m = trNow.getUTCMonth();
  const d = trNow.getUTCDate();
  // TR-midnight expressed in UTC = (y, m, d, 00:00 TR) − 3h
  const start = new Date(Date.UTC(y, m, d, 0, 0, 0, 0) - TR_OFFSET_MS);
  const end = new Date(Date.UTC(y, m, d + 1, 0, 0, 0, 0) - TR_OFFSET_MS);
  return { start, end };
}
