export function size(bytes) {
  const scale = bytes >= 1048576 ? 2 : bytes >= 1024 ? 1 : 0;
  return (
    (bytes / 1024 ** scale).toFixed(scale ? 2 : 0) +
    " " +
    ["B", "KiB", "MiB"][scale]
  );
}
