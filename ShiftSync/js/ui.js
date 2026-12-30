import { $, el } from "./view.js";
import { days } from "./dateUtils.js";
import { departments } from "./employees.js";
import { types } from "./shifts.js";
function field(title, name, value, type = "text", choices = []) {
  const input = el(type === "select" ? "select" : "input");
  if (type === "select")
    for (const [id, label] of choices) input.add(new Option(label, id));
  else input.type = type;
  input.name = name;
  if (type === "checkbox") input.checked = value;
  else {
    input.required = true;
    input.value = value ?? input.value;
  }
  return el("label", title, input);
}
const options = (values) => values.map((v) => [v, v]);
export function personForm(p) {
  $("fields").replaceChildren(
    field("Name", "name", p.name),
    field("Role", "role", p.role),
    field(
      "Department",
      "department",
      p.department,
      "select",
      options(departments),
    ),
    field("Weekly limit in hours", "limit", p.weeklyHourLimit ?? 40, "number"),
    el("h3", "Weekly availability"),
  );
  days.forEach((day, i) => {
    const existing = p.availability?.find((a) => a.weekday === i);
    const row = el(
      "div",
      field(day, "on" + i, p.availability ? !!existing : i < 5, "checkbox"),
      field("From", "from" + i, existing?.availableFrom ?? "09:00", "time"),
      field("Until", "until" + i, existing?.availableUntil ?? "17:00", "time"),
    );
    row.className = "row";
    $("fields").append(row);
  });
}
export function shiftForm(s, people, start) {
  $("fields").replaceChildren(
    field(
      "Employee",
      "employeeId",
      s.employeeId,
      "select",
      people.map((p) => [
        p.employeeId,
        p.name + " · " + p.department + " · " + p.employeeId.slice(0, 4),
      ]),
    ),
    field("Date", "date", s.date ?? start, "date"),
    field("Start", "startTime", s.startTime ?? "09:00", "time"),
    field("End", "endTime", s.endTime ?? "17:00", "time"),
    field("Break in minutes", "breakMinutes", s.breakMinutes ?? 30, "number"),
    field("Category", "shiftType", s.shiftType, "select", options(types)),
  );
}
