export function download(row) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(row.file.slice(0, row.file.size, row.type));
  a.download = row.proposed;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 15000);
}
/** Write to a new, uniquely named subdirectory in a user-approved location. */
export async function saveCopies(files) {
  const parent = await window.showDirectoryPicker({ mode: "readwrite" });
  const name = "FileForge-" + crypto.randomUUID();
  const folder = await parent.getDirectoryHandle(name, { create: true });
  for (const { file, proposed } of files) {
    const handle = await folder.getFileHandle(proposed, { create: true });
    const stream = await handle.createWritable();
    await file.stream().pipeTo(stream);
  }
  return name;
}
