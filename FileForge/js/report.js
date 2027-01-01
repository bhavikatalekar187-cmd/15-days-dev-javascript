/** Convert processed file metadata to an Excel-friendly CSV document. */
export function toCSV(files) {
  const headers = ["Original name", "Proposed name", "Size (bytes)", "Type", "Category", "Status", "SHA-256"];
  const cell = (value) => '"' + String(value ?? "").replace(/"/g, '""') + '"';
  const rows = files.map((f) => [f.original, f.proposed, f.size, f.type, f.category, f.status, f.hash || ""]);
  return [headers, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
}
