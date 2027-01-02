import { $, report, stats } from "./view.js";
import { editor } from "./editor.js";
import { sample } from "./fileHandler.js";
import { format } from "./formatter.js";
import { parse } from "./parser.js";
import { diff } from "./diffEngine.js";
import { summary } from "./statistics.js";
import { renderTree } from "./treeRenderer.js";
import { buildReport } from "./report.js";
let latestReport = null;
function reset() {
  latestReport = null;
  $("export").disabled = true;
  report();
  $("tree").replaceChildren();
  $("stats").replaceChildren();
  $("intro").hidden = false;
}
const editors = ["Original JSON", "Updated JSON"].map((name) =>
  editor(name, reset),
);
function fill(values) {
  editors.forEach((e, i) => e.set(values[i]));
}
$("clear").onclick = () => {
  if (confirm("Clear both editors?")) fill(["", ""]);
};
$("sample").onclick = async () => {
  try {
    fill((await Promise.all(["original", "updated"].map(sample))).map(format));
  } catch (e) {
    report(e);
  }
};
$("format").onclick = () => {
  try {
    fill(editors.map((e) => (e.get() ? format(e.get()) : "")));
  } catch (e) {
    report(e);
  }
};
$("compare").onclick = () => {
  reset();
  try {
    const [a, b] = editors.map((e) => parse(e.get()));
    const root = diff(a, b);
    const counts = summary(root);
    latestReport = buildReport(root, counts);
    $("export").disabled = false;
    stats("stats", {
      Added: counts.added,
      Removed: counts.removed,
      Modified: counts.modified,
      "Type changes": counts.type,
      "Total differences": counts.total,
    });
    $("intro").hidden = true;
    $("tree").replaceChildren(
      counts.total ? "Changes detected" : "Documents match",
      renderTree(root),
    );
  } catch (e) {
    report(e);
  }
};
$("export").onclick = () => {
  if (!latestReport) return;
  const blob = new Blob([JSON.stringify(latestReport, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "configdiff-report-" + new Date().toISOString().slice(0, 10) + ".json";
  link.click();
  URL.revokeObjectURL(url);
};
