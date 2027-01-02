/**
 * Build a portable, value-preserving report from a comparison tree.
 * Values are included only when present on their respective side.
 */
export function buildReport(tree, counts, generatedAt = new Date().toISOString()) {
  const changes = [];
  function visit(node) {
    if (node.children) {
      node.children.forEach(visit);
      return;
    }
    if (node.type === "unchanged") return;
    const change = { path: [...node.path], type: node.type };
    if (Object.hasOwn(node, "oldValue")) change.oldValue = node.oldValue;
    if (Object.hasOwn(node, "newValue")) change.newValue = node.newValue;
    changes.push(change);
  }
  visit(tree);
  return {
    tool: "ConfigDiff",
    version: 1,
    generatedAt,
    summary: { ...counts },
    changes,
  };
}
