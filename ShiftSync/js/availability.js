import { weekday } from "./dateUtils.js";
export function available(person, s) {
  return person.availability.some(
    (a) =>
      a.weekday === weekday(s.date) &&
      a.availableFrom <= s.startTime &&
      a.availableUntil >= s.endTime,
  );
}
