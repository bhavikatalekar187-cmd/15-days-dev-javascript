import { parse } from "./parser.js";
export function format(text) {
  const result = JSON.stringify(parse(text), null, 2);
  if (result.length > 250000)
    throw Error("Formatted document would exceed the editor limit.");
  return result;
}
