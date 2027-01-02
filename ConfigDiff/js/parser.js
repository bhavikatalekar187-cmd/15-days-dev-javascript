import { validate } from "./validator.js";
export function parse(text) {
  if (text.length > 250000) throw Error("Limit is 250,000 characters.");
  if (!text.trim()) throw Error("Enter a JSON value.");
  return validate(JSON.parse(text));
}
