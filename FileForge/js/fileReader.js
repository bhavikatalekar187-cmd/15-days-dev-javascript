export function read(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error("Cannot read file"));
    reader.readAsArrayBuffer(file);
  });
}
