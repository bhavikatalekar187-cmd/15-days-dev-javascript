import { run, rejects } from "./testRunner.js";
import { diff } from "../js/diffEngine.js";
import { summary } from "../js/statistics.js";
import { parse } from "../js/parser.js";
import { buildReport } from "../js/report.js";
const count = (a, b) => summary(diff(a, b));
run([
  ["Key order", 0, () => count({ a: 1, b: 2 }, { b: 2, a: 1 }).total],
  ["Add", 1, () => count({}, { a: 0 }).added],
  ["Remove", 1, () => count({ a: false }, {}).removed],
  ["Modify", 1, () => count(1, 2).modified],
  [
    "Nested keys",
    ["a.b", "[x]"],
    () =>
      diff({ "a.b": { "[x]": 2 } }, { "a.b": { "[x]": 3 } }).children[0]
        .children[0].path,
  ],
  ["Arrays", 2, () => count([[1, 2]], [[2, 1]]).modified],
  ["Null", 1, () => count({ a: null }, {}).removed],
  ["Boolean", 1, () => count(true, false).modified],
  ["Types", 1, () => count([], {}).type],
  ["Malformed", true, () => rejects(() => parse("{"))],
  ["Own key", 1, () => count(parse('{"__proto__":0}'), {}).removed],
  [
    "Report preserves path and values",
    { path: ["settings", "enabled"], type: "modified", oldValue: false, newValue: true },
    () => buildReport(diff({ settings: { enabled: false } }, { settings: { enabled: true } }), count({ settings: { enabled: false } }, { settings: { enabled: true } }), "2027-01-02T00:00:00.000Z").changes[0],
  ],
  [
    "Report omits absent side",
    false,
    () => Object.hasOwn(buildReport(diff({}, { added: 1 }), count({}, { added: 1 }), "2027-01-02T00:00:00.000Z").changes[0], "oldValue"),
  ],
]);
