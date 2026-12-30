import { ServiceQueue } from "./queue.js";
export const key = "queuepilot.v1";
export function load() {
  return new ServiceQueue(JSON.parse(localStorage.getItem(key) ?? "[]"));
}
export function save(queue) {
  localStorage.setItem(key, JSON.stringify(queue.snapshot()));
}
