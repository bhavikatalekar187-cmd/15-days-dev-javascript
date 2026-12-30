export const overlaps = (a, b) =>
  a.startTime < b.endTime && b.startTime < a.endTime;
