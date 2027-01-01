import { $, action, report } from "./view.js";
import { describe, processFiles } from "./fileManager.js";
import { categories } from "./categorizer.js";
import { render, icon } from "./ui.js";
let files = [],
  filter = "All files",
  busy = false;
function draw() {
  render(files, filter, (id) => {
    files = files.filter((f) => f.id !== id);
    draw();
  });
  for (const b of $("filters").children)
    b.setAttribute("aria-pressed", b.textContent === filter);
  if (!busy)
    $("progress").textContent = files.length
      ? "Processing finished"
      : "Ready for files";
}
for (const name of ["All files", ...categories, "Duplicates"]) {
  const button = action(name, () => {
    filter = name;
    draw();
  });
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
  let done = 0,
    last = 0;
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
$("picker").onchange = (e) => {
  add(e.target.files);
  e.target.value = "";
};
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
    files = [];
    filter = "All files";
    draw();
  }
};
$("rules").onsubmit = (e) => {
  e.preventDefault();
  draw();
  $("progress").textContent = "Preview updated · " + files.length + " files";
};
$("rules").oninput = draw;
draw();
import { saveCopies } from "./download.js";
$("bulk").onclick = async () => {
  const batch = files.map((f) => ({ ...f }));
  $("bulk").disabled = true;
  try {
    const name = await saveCopies(batch);
    report(batch.length + " copies saved to " + name);
  } catch (e) {
    report(
      "Save stopped. Check the selected folder for any copies already written. " +
        e.message,
    );
  } finally {
    $("bulk").disabled = false;
  }
};
