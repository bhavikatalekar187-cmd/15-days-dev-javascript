import { key, load, save } from "./storage.js";
import { ServiceQueue } from "./queue.js";
const channel = window.BroadcastChannel ? new BroadcastChannel(key) : null;
export function subscribe(refresh) {
  window.addEventListener("storage", (e) => {
    if (e.key === key || !e.key) refresh();
  });
  window.addEventListener("queuechange", refresh);
  window.addEventListener("pageshow", refresh);
  if (channel) channel.onmessage = refresh;
}
/** Read again under the same origin lock so simultaneous clicks cannot reuse a ticket. */
export async function commit(change) {
  if (!navigator.locks)
    throw Error("Use a current browser on localhost with Web Locks enabled.");
  return navigator.locks.request(key, () => {
    const q = change ? load() : new ServiceQueue();
    if (change) change(q);
    save(q);
    window.dispatchEvent(new CustomEvent("queuechange"));
    channel?.postMessage("refresh");
  });
}
