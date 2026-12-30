export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export function validDate(s) {
  return (
    /^\d{4}-\d\d-\d\d$/.test(s) &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().startsWith(s)
  );
}
export const shiftDate = (s, n) =>
  new Date(Date.parse(s) + n * 86400000).toISOString().slice(0, 10);
export const weekday = (s) => (new Date(s).getUTCDay() + 6) % 7;
export const monday = (s) => shiftDate(s, -weekday(s));
export function minutes(s) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) throw Error("Use a valid time.");
  return Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
}
