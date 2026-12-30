import { $, report } from "./view.js";
import { load, save } from "./storage.js";
import { departments } from "./employees.js";
import { personForm, shiftForm } from "./ui.js";
import { monday, shiftDate, days } from "./dateUtils.js";
import { calendar } from "./calendar.js";
let data = { employees: [], shifts: [] },
  start = monday(
    new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10),
  );
try {
  data = load();
} catch (e) {
  report("Cannot load saved roster. " + e.message);
}
$("filter").add(new Option("All departments", ""));
for (const d of departments) $("filter").add(new Option(d, d));
const render = () => calendar(data, start, $("filter").value);
function apply(next, week = start) {
  save(next);
  data = next;
  start = week;
  report();
  render();
  $("modal").close();
}
function open(type, item = {}) {
  const person = type === "employee";
  $("error").textContent = "";
  $("title").textContent = (Object.keys(item).length ? "Edit " : "Add ") + type;
  $("remove").hidden = !item.shiftId;
  if (person) personForm(item);
  else shiftForm(item, data.employees, start);
  $("modal").showModal();
  $("remove").onclick = () => {
    if (confirm("Remove this shift?"))
      try {
        apply({
          ...data,
          shifts: data.shifts.filter((s) => s.shiftId !== item.shiftId),
        });
      } catch (e) {
        $("error").textContent = e.message;
      }
  };
  $("editor").onsubmit = (e) => {
    e.preventDefault();
    try {
      const f = Object.fromEntries(new FormData(e.target)),
        next = structuredClone(data);
      if (person) {
        const employeeId = item.employeeId || crypto.randomUUID();
        const p = {
          employeeId,
          name: f.name.trim(),
          role: f.role.trim(),
          department: f.department,
          status: "Active",
          weeklyHourLimit: Number(f.limit),
          availability: days.flatMap((day, i) =>
            f["on" + i]
              ? [
                  {
                    employeeId,
                    weekday: i,
                    availableFrom: f["from" + i],
                    availableUntil: f["until" + i],
                  },
                ]
              : [],
          ),
        };
        const index = next.employees.findIndex(
          (x) => x.employeeId === employeeId,
        );
        if (index === -1) next.employees.push(p);
        else next.employees[index] = p;
        next.shifts.forEach((s) => {
          if (s.employeeId === employeeId) s.department = p.department;
        });
        apply(next);
      } else {
        next.shifts = next.shifts.filter((s) => s.shiftId !== item.shiftId);
        next.shifts.push({
          ...f,
          shiftId: item.shiftId || crypto.randomUUID(),
          breakMinutes: Number(f.breakMinutes),
          department: next.employees.find((p) => p.employeeId === f.employeeId)
            .department,
        });
        apply(next, monday(f.date));
      }
      $("filter").value = "";
      render();
    } catch (error) {
      $("error").textContent = error.message;
    }
  };
}
$("register").onclick = () => open("employee");
$("addShift").onclick = () => open("shift");
$("cancel").onclick = () => $("modal").close();
$("print").onclick = () => print();
$("filter").onchange = render;
for (const [id, n] of [
  ["prev", -7],
  ["next", 7],
])
  $(id).onclick = () => {
    start = shiftDate(start, n);
    render();
  };
$("overview").onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const { person, shift } = button.dataset;
  if (person)
    open(
      "employee",
      data.employees.find((p) => p.employeeId === person),
    );
  if (shift)
    open(
      "shift",
      data.shifts.find((s) => s.shiftId === shift),
    );
};
$("sample").onclick = async () => {
  if (
    !confirm(
      "Replace the full roster with 12 fictional employees and their shifts for this week?",
    )
  )
    return;
  try {
    const response = await fetch("./data/sampleData.json");
    if (!response.ok) throw Error("Sample data unavailable");
    const demo = await response.json();
    for (const s of demo.shifts)
      s.date = shiftDate(start, days.indexOf(s.date));
    apply(demo);
    $("filter").value = "";
    render();
  } catch (e) {
    report(e);
  }
};
render();
