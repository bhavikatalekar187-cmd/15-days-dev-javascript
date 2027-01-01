export function valid(name) {
  return (
    !!name.trim() &&
    name.length <= 255 &&
    !/[<>:"/\\|?*\x00-\x1f]|[. ]$|^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(
      name,
    )
  );
}
export function conflicts(names) {
  const seen = new Set(),
    bad = new Set();
  for (const name of names) {
    const key = name.normalize().toLowerCase();
    if (seen.has(key)) bad.add(key);
    seen.add(key);
  }
  return bad;
}
