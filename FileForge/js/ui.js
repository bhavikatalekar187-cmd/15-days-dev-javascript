import { $, table, stats, el, action } from "./view.js";
import { size } from "./utils.js";
import { groups } from "./duplicateDetector.js";
import { valid, conflicts } from "./validator.js";
import { rename } from "./renameEngine.js";
import { download } from "./download.js";
export function icon(name) {
  const img = el("img");
  img.src = "assets/icons/" + name.replace(" ", "") + ".svg";
  img.alt = "";
  return img;
}
export function render(files, filter, remove) {
  const rules = Object.fromEntries(new FormData($("rules")));
  files.forEach((f, i) => (f.proposed = rename(f.original, rules, i)));
  const bad = conflicts(files.map((f) => f.proposed)),
    dupes = groups(files);
  $("bulk").hidden =
    !window.showDirectoryPicker ||
    files.length < 2 ||
    bad.size > 0 ||
    !files.every((f) => f.hash && valid(f.proposed));
  const visible = files.filter(
    (f) =>
      filter === "All files" ||
      filter === f.category ||
      (filter === "Duplicates" && dupes.has(f.hash)),
  );
  const rows = visible.map((f) => {
    const conflict = bad.has(f.proposed.normalize().toLowerCase());
    const cell = el(
      "div",
      icon(f.category),
      f.original,
      el("small", f.type || f.category),
      el("small", new Date(f.modified).toLocaleDateString()),
    );
    const state = [
      f.status,
      dupes.has(f.hash) ? "Duplicate content" : "",
      conflict ? "Name conflict" : "",
      !valid(f.proposed) ? "Invalid name" : "",
    ]
      .filter(Boolean)
      .join(" · ");
    const controls = el("div");
    if (!conflict && valid(f.proposed) && f.hash)
      controls.append(action("Download", () => download(f)));
    controls.append(action("Remove", () => remove(f.id)));
    return [cell, f.proposed || "—", size(f.size), f.category, state, controls];
  });
  $("files").replaceChildren(
    rows.length
      ? table(["Original", "Preview", "Size", "Type", "Status", "Copies"], rows)
      : files.length
        ? "No matches in this category."
        : "",
  );
  $("drop").querySelector("img").hidden = files.length > 0;
  stats("summary", {
    Files: files.length,
    "Selected size": size(files.reduce((n, f) => n + f.size, 0)),
    "Duplicate groups": dupes.size,
    "Conflicting names": bad.size,
  });
}
