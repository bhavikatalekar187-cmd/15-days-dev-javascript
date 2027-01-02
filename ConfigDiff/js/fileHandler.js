import { parse } from "./parser.js";
export async function readFile(file) {
  if (!file.name.toLowerCase().endsWith(".json") || file.size > 1000000)
    throw Error("Choose a .json file up to 1 MB.");
  const text = await file.text().then((value) => value.trim());
  parse(text);
  return text;
}
export async function sample(side) {
  const response = await fetch("./samples/config-" + side + ".json");
  if (!response.ok) throw Error("Sample unavailable. Run with Live Server.");
  return response.text();
}
