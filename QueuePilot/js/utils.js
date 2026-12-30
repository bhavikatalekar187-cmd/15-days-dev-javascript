export const stamp = (t) => new Date(t).toLocaleTimeString();
export function duration(ms) {
  if (ms === null) return "Need history";
  const s = Math.max(0, Math.round(ms / 1000));
  return Math.floor(s / 60) + "m " + (s % 60) + "s";
}
export function clock() {
  const now = Date.now();
  document.getElementById("clock").textContent = new Date(now).toLocaleString();
  document
    .querySelectorAll("[data-time]")
    .forEach(
      (node) => (node.textContent = duration(now - Number(node.dataset.time))),
    );
}
