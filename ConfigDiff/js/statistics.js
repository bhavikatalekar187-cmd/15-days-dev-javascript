export function summary(tree) {
  const tally = { added: 0, removed: 0, modified: 0, type: 0, total: 0 };
  function visit(node) {
    if (node.children) node.children.forEach(visit);
    else if (node.type !== "unchanged") {
      tally[node.type]++;
      tally.total++;
    }
  }
  visit(tree);
  return tally;
}
