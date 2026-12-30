import { $, el, report } from "./view.js";
import { active, desks } from "./counters.js";
import { load } from "./storage.js";
import { subscribe } from "./synchronization.js";
import { clock } from "./utils.js";
function refresh() {
  try {
    const rows = load().snapshot();
    const grid = el(
      "div",
      ...desks.map((n) =>
        el(
          "article",
          "Counter " + n,
          el("strong", active(rows, n)?.number || "—"),
        ),
      ),
    );
    grid.className = "grid";
    $("board").replaceChildren(
      grid,
      el("h2", "Up next"),
      rows
        .filter((t) => t.status === "WAITING")
        .slice(0, 6)
        .map((t) => t.number)
        .join(" · ") || "No waiting tickets",
    );
    clock();
  } catch (e) {
    report(e);
  }
}
subscribe(refresh);
refresh();
setInterval(clock, 1000);
