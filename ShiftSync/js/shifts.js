import { available } from "./availability.js";
import { overlaps } from "./conflictDetector.js";
import { monday, validDate } from "./dateUtils.js";
import { duration, total } from "./workingHours.js";
import { validateEmployee } from "./employees.js";
export const types = ["Morning", "Afternoon", "Evening"];
/** Validate the complete proposed roster before replacing saved data. */
export function validate(data) {
  const people = new Map(),
    weeks = new Map(),
    ids = new Set();
  for (const p of data.employees) {
    validateEmployee(p);
    if (people.has(p.employeeId)) throw Error("Repeated employee ID");
    people.set(p.employeeId, p);
  }
  for (const s of data.shifts) {
    const p = people.get(s.employeeId);
    if (
      !p ||
      !s.shiftId ||
      ids.has(s.shiftId) ||
      !validDate(s.date) ||
      !types.includes(s.shiftType) ||
      s.department !== p.department
    )
      throw Error("Check employee, date, department and shift details.");
    ids.add(s.shiftId);
    duration(s);
    if (!available(p, s))
      throw Error(p.name + " is unavailable on " + s.date + " at that time.");
    const key = p.employeeId + ":" + monday(s.date),
      week = weeks.get(key) || [];
    if (week.some((other) => other.date === s.date && overlaps(s, other)))
      throw Error("This assignment overlaps another shift on " + s.date);
    week.push(s);
    weeks.set(key, week);
    if (total(week) > p.weeklyHourLimit * 60)
      throw Error(
        p.name + " exceeds the weekly limit on the week of " + monday(s.date),
      );
  }
  return data;
}
