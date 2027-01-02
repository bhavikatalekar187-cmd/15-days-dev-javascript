/** Limit traversal before comparison, including arrays and empty containers. */
export function validate(root) {
  let count = 0;
  function visit(value, depth) {
    if (depth > 50 || ++count > 5000)
      throw Error("Use up to 50 levels and 5,000 nodes.");
    if (typeof value === "number" && !Number.isFinite(value))
      throw Error("Number outside supported range.");
    if (value !== null && typeof value === "object")
      Object.values(value).forEach((child) => visit(child, depth + 1));
  }
  visit(root, 1);
  return root;
}
