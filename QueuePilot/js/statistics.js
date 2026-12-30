/** Estimate the next ticket using unfinished work and three parallel desks. */
export function metrics(rows, now = Date.now()) {
  const count = (status) => rows.filter((t) => t.status === status);
  const done = count("COMPLETED"),
    waiting = count("WAITING").length,
    busy = count("SERVING").length;
  const mean = done.length
    ? done.reduce((sum, t) => sum + t.end - t.start, 0) / done.length
    : null;
  const loads = count("SERVING").map((t) =>
    Math.max(0, mean - (now - t.start)),
  );
  while (loads.length < 3) loads.push(0);
  for (let i = 0; i < waiting; i++)
    loads[loads.indexOf(Math.min(...loads))] += mean;
  return {
    waiting,
    busy,
    completed: done.length,
    mean,
    estimate: mean === null ? null : Math.min(...loads),
  };
}
