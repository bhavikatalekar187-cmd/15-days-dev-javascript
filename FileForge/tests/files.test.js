import { run } from "./testRunner.js";
import { split, rename } from "../js/renameEngine.js";
import { conflicts, valid } from "../js/validator.js";
import { digest } from "../js/duplicateDetector.js";
import { category } from "../js/categorizer.js";
import { size } from "../js/utils.js";
run([
  ["Parse", ["a.b", ".js"], () => split("a.b.js")],
  ["Preserve", "A.Jpg", () => rename("a.Jpg", { mode: "Uppercase" })],
  ["Prefix", "xa", () => rename("a", { prefix: "x" })],
  ["Suffix", "ay", () => rename("a", { suffix: "y" })],
  ["Sequence", "002.png", () => rename("a.png", { number: "only" }, 1)],
  ["Collision", 1, () => conflicts(["A", "a"]).size],
  [
    "Content",
    true,
    async () =>
      (await digest(new File(["abc"], "a"))) ===
      (await digest(new File(["abc"], "b"))),
  ],
  ["Invalid", false, () => valid("abc?")],
  ["Reserved COM9", false, () => valid("COM9.txt")],
  ["Reserved COM superscript", false, () => valid("COM¹.txt")],
  ["Reserved LPT superscript", false, () => valid("LPT³.log")],
  ["COM0 is not a reserved device name", true, () => valid("COM0.txt")],
  ["Category", "Videos", () => category(".mp4")],
  ["Size", "1.00 KiB", () => size(1024)],
  ["Dotfile", [".env", ""], () => split(".env")],
]);
