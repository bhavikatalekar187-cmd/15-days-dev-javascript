import { run, rejects } from "./testRunner.js";
import { validateEmployee } from "../js/employees.js";
import { available } from "../js/availability.js";
import { validDate, monday, shiftDate } from "../js/dateUtils.js";
import { overlaps } from "../js/conflictDetector.js";
import { duration, total } from "../js/workingHours.js";
import { restore } from "../js/storage.js";
const s = {
  date: "2026-12-28",
  startTime: "09:00",
  endTime: "12:00",
  breakMinutes: 15,
};
run([
  ["Employee", true, () => rejects(() => validateEmployee({ name: "" }))],
  ["Duration", 180, () => duration({ ...s, breakMinutes: 0 })],
  ["Overlap", true, () => overlaps(s, s)],
  [
    "Adjacent",
    false,
    () => overlaps(s, { startTime: "12:00", endTime: "13:00" }),
  ],
  [
    "Available",
    true,
    () =>
      available(
        {
          availability: [
            { weekday: 0, availableFrom: "08:00", availableUntil: "13:00" },
          ],
        },
        s,
      ),
  ],
  ["Break", 165, () => duration(s)],
  ["Weekly", 330, () => total([s, { ...s, date: "2026-12-29" }])],
  ["Date", false, () => validDate("2026-02-29")],
  ["Week", "2027-01-04", () => shiftDate(monday(s.date), 7)],
  [
    "Restore",
    0,
    () => restore('{"employees":[],"shifts":[]}').employees.length,
  ],
  [
    "Overnight",
    true,
    () => rejects(() => duration({ ...s, endTime: "04:00" })),
  ],
]);
