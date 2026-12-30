import { run, rejects } from "./testRunner.js";
import { ServiceQueue } from "../js/queue.js";
import { metrics } from "../js/statistics.js";
const q = new ServiceQueue(),
  add = () => q.enqueue("General Enquiry", 0);
run([
  ["Empty", true, () => q.isEmpty()],
  ["Issue", "A001", () => add().number],
  [
    "FIFO",
    "A001",
    () => {
      add();
      return q.peek().number;
    },
  ],
  ["Assign", 1, () => q.dequeue(1, 0).counter],
  ["Busy", true, () => rejects(() => q.dequeue(1))],
  [
    "Skip",
    "SKIPPED",
    () => {
      q.skipToken(q.snapshot()[0].id);
      return q.snapshot()[0].status;
    },
  ],
  [
    "Recall at end",
    "A002",
    () => {
      q.recallToken(q.snapshot()[0].id);
      return q.peek().number;
    },
  ],
  [
    "Complete",
    1,
    () => {
      q.completeService(q.dequeue(2, 0).id, 5000);
      return metrics(q.snapshot()).completed;
    },
  ],
  [
    "Estimate",
    5000,
    () => {
      add();
      add();
      return metrics(q.snapshot()).estimate;
    },
  ],
  ["Restore", 3, () => new ServiceQueue(q.snapshot()).getSize()],
  [
    "No double completion",
    true,
    () => rejects(() => q.completeService(q.snapshot()[0].id)),
  ],
]);
