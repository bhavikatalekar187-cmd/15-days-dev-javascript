/** Cases supply a name, expected value and a synchronous or asynchronous action. */
export async function run(cases) {
  let pass = 0;
  for (const [name, expected, test] of cases) {
    let result,
      ok = false;
    try {
      result = await test();
      ok = JSON.stringify(expected) === JSON.stringify(result);
    } catch (e) {
      result = e.message;
    }
    if (ok) pass++;
    const row = document.querySelector("tbody").insertRow();
    for (const item of [name, ok ? "PASS" : "FAIL", expected, result])
      row.insertCell().textContent = JSON.stringify(item);
  }
  document.querySelector("#score").textContent =
    pass + " passed · " + (cases.length - pass) + " failed";
}
export function rejects(fn) {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
}
