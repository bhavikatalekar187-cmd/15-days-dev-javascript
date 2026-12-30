import { days, shiftDate } from "./dateUtils.js";
import { duration, hours, total } from "./workingHours.js";
import { $, el, table, stats } from "./view.js";
export function calendar(data, start, filter) {
  const dates = days.map((d, i) => shiftDate(start, i)),
    people = data.employees.filter((p) => !filter || p.department === filter);
  const shifts = data.shifts
    .filter(
      (s) => dates.includes(s.date) && (!filter || s.department === filter),
    )
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
  $("range").textContent = start + " — " + dates[6];
  $("none").hidden = people.length > 0;
  $("addShift").disabled = !data.employees.length;
  stats("overviewStats", {
    Employees: people.length,
    Scheduled: new Set(shifts.map((s) => s.employeeId)).size,
    Shifts: shifts.length,
    "Working time": hours(total(shifts)),
    Breaks: hours(shifts.reduce((n, s) => n + s.breakMinutes, 0)),
  });
  const rows = [],
    directory = [],
    summary = [];
  for (const p of people) {
    const own = shifts.filter((s) => s.employeeId === p.employeeId);
    const cells = dates.map((day) => {
      const list = own.filter((s) => s.date === day),
        cell = el("div");
      for (const s of list) {
        const button = el(
          "button",
          s.shiftType,
          el("small", s.startTime + "–" + s.endTime),
          hours(duration(s)),
        );
        button.dataset.shift = s.shiftId;
        button.className = s.shiftType;
        cell.append(button);
      }
      if (list.length) cell.append(el("small", "Day " + hours(total(list))));
      return cell;
    });
    rows.push([el("b", p.name, el("small", p.department)), ...cells]);
    summary.push([
      p.name,
      own.length,
      hours(total(own)),
      p.weeklyHourLimit + "h",
    ]);
    const edit = el("button", "Edit");
    edit.dataset.person = p.employeeId;
    directory.push([
      el("b", p.name, el("small", p.role)),
      p.department,
      p.availability
        .map(
          (a) =>
            days[a.weekday] + " " + a.availableFrom + "–" + a.availableUntil,
        )
        .join(", ") || "Unavailable",
      edit,
    ]);
  }
  $("planner").replaceChildren(
    table(
      ["Employee", ...days.map((d, i) => d + " " + dates[i].slice(5))],
      rows,
    ),
  );
  $("totals").replaceChildren(
    table(["Employee", "Shifts", "Weekly hours", "Limit"], summary),
  );
  $("list").replaceChildren(
    table(["Name", "Department", "Availability", "Profile"], directory),
  );
}
