import { read } from "./fileReader.js";
export async function digest(file) {
  if (!crypto.subtle) throw Error("Hashing requires localhost or HTTPS");
  if (file.size > 32 * 1024 * 1024) throw Error("Over 32 MiB");
  const bytes = await crypto.subtle.digest("SHA-256", await read(file));
  return Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
export function groups(files) {
  const map = new Map();
  for (const f of files)
    if (f.hash) map.set(f.hash, (map.get(f.hash) || 0) + 1);
  return new Map([...map].filter(([, n]) => n > 1));
}
