import { validate } from "./shifts.js";
const key = "shiftsync.v1";
export const restore = (text) => validate(JSON.parse(text));
export const load = () =>
  restore(localStorage.getItem(key) ?? '{"employees":[],"shifts":[]}');
export function save(data) {
  localStorage.setItem(key, JSON.stringify(validate(data)));
}
