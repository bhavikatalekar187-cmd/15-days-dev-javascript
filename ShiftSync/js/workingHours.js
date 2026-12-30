import { minutes } from "./dateUtils.js";
/** Work is measured in minutes so breaks never introduce rounding drift. */
export function duration(s) {
  const span = minutes(s.endTime) - minutes(s.startTime);
  if (span <= 0)
    throw Error(
      "End must be later on the same day. Overnight shifts are unsupported.",
    );
  if (
    !Number.isInteger(s.breakMinutes) ||
    s.breakMinutes < 0 ||
    s.breakMinutes >= span
  )
    throw Error("Break must be shorter than the shift and non-negative.");
  return span - s.breakMinutes;
}
export const total = (rows) => rows.reduce((a, s) => a + duration(s), 0);
export const hours = (m) => Math.floor(m / 60) + "h " + (m % 60) + "m";
