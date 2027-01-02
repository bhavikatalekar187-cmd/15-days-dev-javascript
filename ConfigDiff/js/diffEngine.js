import { kind } from "./utils.js";
/** Each path is an array. String keys and numeric indices remain distinct. */
export function diff(a, b, path = []) {
  const node = { path, oldValue: a, newValue: b };
  if (kind(a) !== kind(b)) return { ...node, type: "type" };
  if (!["array", "object"].includes(kind(a)))
    return { ...node, type: a === b ? "unchanged" : "modified" };
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  if (!keys.size) return { ...node, type: "unchanged" };
  const children = [];
  for (const k of keys) {
    const next = [...path, Array.isArray(a) ? Number(k) : k];
    if (!Object.hasOwn(a, k))
      children.push({ path: next, type: "added", newValue: b[k] });
    else if (!Object.hasOwn(b, k))
      children.push({ path: next, type: "removed", oldValue: a[k] });
    else children.push(diff(a[k], b[k], next));
  }
  return { path, children };
}
