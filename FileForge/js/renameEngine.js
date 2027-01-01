/** Treat a leading dot as part of the name. Protect the final extension. */
export function split(name) {
  const i = name.lastIndexOf(".");
  return i <= 0 ? [name, ""] : [name.slice(0, i), name.slice(i)];
}
export function rename(name, r, index = 0) {
  let [base, ext] = split(name);
  if (r.find) base = base.split(r.find).join(r.replacement ?? "");
  const digits = String(index + 1).padStart(3, "0");
  if (r.number === "only") base = digits;
  if (r.number === "append") base += "_" + digits;
  base = (r.prefix || "") + base + (r.suffix || "");
  if (r.mode === "Uppercase") base = base.toUpperCase();
  if (r.mode === "Lowercase") base = base.toLowerCase();
  return base ? base + ext : "";
}
