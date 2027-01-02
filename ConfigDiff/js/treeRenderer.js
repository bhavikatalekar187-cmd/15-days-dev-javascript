import { el } from "./view.js";
import { pathText } from "./utils.js";
const show = (value) =>
  value === undefined ? "(absent)" : JSON.stringify(value);
export function renderTree(node) {
  const path = pathText(node.path);
  if (node.children) {
    const group = el(
      "details",
      el("summary", path),
      ...node.children.map(renderTree),
    );
    group.open = node.path.length < 2;
    return group;
  }
  const row = el(
    "article",
    el("b", node.type === "type" ? "type changed" : node.type),
    " " + path,
    el(
      "pre",
      "Original  " + show(node.oldValue) + "\nUpdated   " + show(node.newValue),
    ),
  );
  row.className = node.type;
  return row;
}
