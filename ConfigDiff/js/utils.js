export const kind = (x) =>
  x === null ? "null" : Array.isArray(x) ? "array" : typeof x;
export const pathText = (path) =>
  "$" + path.map((k) => "[" + JSON.stringify(k) + "]").join("");
export function debounce(fn, ms) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
}
