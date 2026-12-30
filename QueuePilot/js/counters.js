export const desks = [1, 2, 3];
export const active = (rows, n) =>
  rows.find((t) => t.status === "SERVING" && t.counter === n);
