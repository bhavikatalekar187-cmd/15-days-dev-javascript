import { $, action, report } from "./view.js";
import { describe, processFiles } from "./fileManager.js";
import { categories } from "./categorizer.js";
import { render, icon } from "./ui.js";
let files = [], filter = "All files", busy = false;
let undoRules = null;\nlet previousRules = rulesValue();
function rulesValue() {
  return Object.fromEntries(new FormData($("rules")));
}
function setRules(value) {
  for (const [key, next] of Object.entries(value || {})) {
    const field = $("rules").elements.namedItem(key);
    if (field) field.value = next;
  }
}
function draw() {
  render(files, filter, (id) => {
    files = files.filter((f) => f.id !== id);
    draw();
  }, { search: $("search").value, sort: $("sort").value });
  for (const b of $("filters").children)
    b.setAttribute("aria-pressed", b.textContent.trim() === filter);
  $("undo-rules").disabled = !undoRules;
  $("export-report").disabled = files.length === 0;
  if (!busy) $("progress").textContent = files.length ? "Processing finished" : "Ready for files";
}
for (const name of ["All files", ...categories, "Duplicates"]) {
  const button = action(name, () => { filter = name; draw(); });
  button.setAttribute("aria-pressed", name === filter ? "true" : "false");
  button.prepend(icon(name));
  $("filters").append(button);
}
async function add(list) {
  if (busy || !list.length) return;
  report();
  const batch = Array.from(list, describe);
  files.push(...batch);
  filter = "All files";
  busy = true;
  $("add").disabled = $("clear").disabled = true;
  draw();
  let done = 0, last = 0;
  $("progress").textContent = "Reading files…";
  await processFiles(batch, () => {
    done++;
    if (performance.now() - last > 80) {
      last = performance.now();
      $("progress").textContent = done + " / " + batch.length + " processed";
    }
  });
  busy = false;
  $("add").disabled = $("clear").disabled = false;
  draw();
}
$("picker").onchange = (e) => { add(e.target.files); e.target.value = ""; };
$("drop").onclick = $("add").onclick = () => $("picker").click();
window.ondragover = (e) => e.preventDefault();
window.ondrop = (e) => {
  e.preventDefault();
  $("drop").classList.remove("over");
  if (busy) return report("Wait for the active batch.");
  add(e.dataTransfer.files);
};
$("drop").ondragenter = () => $("drop").classList.add("over");
$("drop").ondragleave = () => $("drop").classList.remove("over");
$("clear").onclick = () => {
  if (files.length && confirm("Clear this list? Disk files are unaffected.")) {
    files = []; filter = "All files"; draw();
  }
};
$("rules").onsubmit = (e) => {
  e.preventDefault();
  const next = rulesValue();
  undoRules = rulesValue();
  setRules(next);
  draw();
  $("progress").textContent = "Preview updated · " + files.length + " files";
};
$("rules").oninput = draw;
$("undo-rules").onclick = () => {
  if (!undoRules) return;
  const restore = undoRules;
  undoRules = null;
  setRules(restore);
  draw();
  $("progress").textContent = "Previous naming settings restored";
};
$("search").oninput = draw;
$("search").onkeydown = (e) => {
  if (e.key === "Escape" && e.currentTarget.value) {
    e.currentTarget.value = "";
    draw();
  }
};
$("sort").onchange = draw;
function csvCell(value) {
  const text = String(value ?? "");
  return '"' + text.replace(/"/g, '""') + '"';
}
$("export-report").onclick = () => {
  const headers = ["Original name", "Proposed name", "Size (bytes)", "Type", "Category", "Status", "SHA-256"];
  const rows = files.map((f) => [f.original, f.proposed, f.size, f.type, f.category, f.status, f.hash || ""]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "fileforge-report.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("export-status").textContent = "CSV report prepared for " + files.length + " files.";
};
import { saveCopies } from "./download.js";
$("bulk").onclick = async () => {
  const batch = files.map((f) => ({ ...f }));
  $("bulk").disabled = true;
  try {
    const name = await saveCopies(batch);
    report(batch.length + " copies saved to " + name);
  } catch (e) {
    report("Save stopped. Check the selected folder for any copies already written. " + e.message);
  } finally { $("bulk").disabled = false; }
};
draw();
