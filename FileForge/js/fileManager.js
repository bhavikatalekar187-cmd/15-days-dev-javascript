import { category } from "./categorizer.js";
import { split } from "./renameEngine.js";
import { digest } from "./duplicateDetector.js";
let id = 0;
export function describe(file) {
  const extension = split(file.name)[1];
  return {
    id: ++id,
    file,
    original: file.name,
    proposed: file.name,
    extension,
    type: file.type,
    size: file.size,
    modified: file.lastModified,
    category: category(extension),
    hash: null,
    status: "Queued",
  };
}
/** Two workers share a cursor. Reading the next index is synchronous. */
export async function processFiles(rows, progress) {
  let cursor = 0;
  async function worker() {
    while (cursor < rows.length) {
      const row = rows[cursor++];
      row.status = "Reading";
      try {
        row.hash = await digest(row.file);
        row.status = "Ready";
      } catch (e) {
        row.status = e.message;
      }
      progress();
    }
  }
  await Promise.allSettled([worker(), worker()]);
}
