import { minutes } from "./dateUtils.js";
export const departments = ["Operations", "Support", "Sales"];
export function validateEmployee(p) {
  if (
    !p.employeeId ||
    !p.name.trim() ||
    !p.role.trim() ||
    !departments.includes(p.department) ||
    !Number.isFinite(p.weeklyHourLimit) ||
    p.weeklyHourLimit <= 0 ||
    p.weeklyHourLimit > 168
  )
    throw Error("Check name, role, department and weekly limit.");
  if (
    !p.availability.every(
      (a) =>
        a.employeeId === p.employeeId &&
        Number.isInteger(a.weekday) &&
        a.weekday >= 0 &&
        a.weekday < 7 &&
        minutes(a.availableFrom) < minutes(a.availableUntil),
    )
  )
    throw Error(
      "Each available day needs an opening time earlier than closing time.",
    );
  return true;
}
