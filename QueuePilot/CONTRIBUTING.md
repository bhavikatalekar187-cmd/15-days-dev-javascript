# Working on QueuePilot

Welcome to the JavaScript track of the JIT ACM 15 Days Dev Challenge 2026. Begin by using the application and reading its [behavior and implementation notes](README.md). Base your work on observations you can demonstrate with a reproducible example.

## Understand the project

An admissions desk may have three staff members but a single line of visitors. QueuePilot gives each arrival a short printable reference. Staff work from the dashboard while visitors follow a public board in a separate tab. Both pages read the same browser state, so a second monitor on the operator computer can show assignments without exposing the controls.

Trace the following sequence in your local copy before changing behavior.

1. Open the dashboard and Public Display on the same machine.
2. Generate General Enquiry, Document Verification and Fee Assistance in order.
3. Call Next at desks 1 and 2. The board shows A001 and A002 while A003 waits.
4. Skip A001 and recall it. The next free counter calls A003 first.
5. Complete A002. Compare its recorded duration with the dashboard mean and review history before resetting.

When discussing results, distinguish what the interface showed from what the underlying data contained. An array preserves arrival order. IDs are UUIDs in the running app. Numeric times are milliseconds from the Unix epoch. WAITING becomes SERVING when called. SERVING becomes COMPLETED or SKIPPED. Only SKIPPED can return to WAITING.

## Development environment and fork

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with the account that owns your fork. Start in the directory where you keep repositories.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript
cd QueuePilot
code .
```

Open the folder in VS Code manually if the `code` command is unavailable. Install the Live Server extension from Extensions if needed. Open `index.html`, right-click and choose **Open with Live Server**. Use the localhost or 127.0.0.1 address shown in your browser. HTTP gives imported modules a consistent origin and allows browser requests for relative files. A double-clicked file URL can block both.

## Source navigation

Follow the listener in `js/app.js` to the function it calls. Use a breakpoint on both sides of the operation and inspect the values in scope. The file roles below describe the current layout.

- [`app.js`](js/app.js) — Coordinate operator actions.
- [`counters.js`](js/counters.js) — Map desks to active tickets.
- [`display.js`](js/display.js) — Refresh public assignments.
- [`queue.js`](js/queue.js) — Enforce ticket state transitions.
- [`statistics.js`](js/statistics.js) — Estimate wait and service times.
- [`storage.js`](js/storage.js) — Read and write the ledger.
- [`synchronization.js`](js/synchronization.js) — Coordinate locked writes and cross-tab updates.
- [`token.js`](js/token.js) — Create a numbered record.
- [`ui.js`](js/ui.js) — Build the operator panels.
- [`utils.js`](js/utils.js) — Format time labels and elapsed intervals.
- [`view.js`](js/view.js) — Construct text-safe DOM elements and surface messages.

## Standards for implementation

### HTML and accessibility

Use semantic sections and native form controls. Associate labels with inputs, preserve the document heading order and keep each ID unique. Verify keyboard access from the first interactive element through the result. Enter, Space and Escape should follow the native behavior of the focused control. Confirm that errors can be understood without color and remain visible when the page is zoomed.

### Layout and styling

A navy operator rail separates navigation from the white cards. Blue marks ticket actions and teal marks service stations. Narrow layouts put the links above the cards. The public page uses large text against navy.

Keep shared colors in the local variables file and scope component selectors to the correct region. Check the page at 360 and 390 pixels, a 768-pixel tablet width and desktop widths including 1024, 1280, 1440 and 1920 pixels. Test long text as well as short examples. A wide table may scroll inside its region. The whole document should fit the viewport.

### JavaScript modules and naming

Use relative import paths with explicit file extensions. Export the functions a caller needs and keep module state private. Use camelCase for functions and variables and PascalCase for classes. Choose names that make units and state transitions clear. Prefer const for stable bindings and let for reassignment. Describe important function parameters, return values, side effects and exceptions in JSDoc, especially when the caller must handle a rejected promise.

### Data consistency and validation

Set idle desk loads to zero and busy loads to their remaining estimated time. Allocate each waiting customer to the least loaded desk. The smallest final load estimates the delay for a new visitor. With three idle desks, three waiting customers and a two-minute mean, the next arrival waits about two minutes. A service running beyond the mean contributes zero remaining time, so treat the estimate as approximate.

Compare the record shape with [the data model](README.md#data-structures). Validate external values at the boundary and render untrusted strings with textContent or a text node. Preserve the original input if validation fails. Keep the DOM consistent with the accepted state and avoid using display labels as identifiers.

### Asynchronous work and errors

The operator acquires a named exclusive lock and reads storage inside it. A failed mutation stops before the write. Successful saves notify both pages. The clock refreshes labels each second. Wait estimates are snapshots calculated when the ledger renders.

Follow existing asynchronous boundaries. Handle rejected promises where an actionable message can reach the user. Release temporary resources when work ends. Check rapid repeated actions and a second operation after failure. Avoid registering a new listener every time a persistent view redraws.

### Storage and privacy

LocalStorage stores the JSON ledger under queuepilot.v1. Startup parses and checks records before use. Use the same origin, port, browser profile and storage partition for every tab. Web Locks requires a trustworthy context such as localhost. When locks are missing the app refuses writes. A storage error prevents a successful update. Keep the operator tab open while serving.

Use fictional service examples in reports. Ticket numbers and timestamps are visible to other people using this browser profile. Public Display is a presentation view without access control. No synchronization occurs between separate devices.

## Verification

Run the [browser tests](tests/index.html) over the same local HTTP server. Inspect the name, expected result and actual result for each failure. Record the browser version, totals and affected cases. For a logic change, demonstrate the previous and revised behavior using equivalent inputs. Use the [manual test matrix](README.md#testing) to check the surrounding workflow.

Test the interface with a keyboard and at high zoom, then check an additional browser when available. Identify any permission prompt, unsupported API or environment you could not exercise. Report observed results separately from assumptions. Capture before and after screenshots for visible changes when they clarify the result. Remove personal information from every attachment.

## Reporting and repository activity

Review [issues](https://github.com/jitacm/15-days-dev-javascript/issues) and [open pull requests](https://github.com/jitacm/15-days-dev-javascript/pulls) before filing a report. Search by the behavior and module name. Add relevant evidence to an existing discussion if it already covers the same behavior.

Provide a concise title and include the initial queue order, selected desk, number of open tabs and observed status sequence. Describe the starting conditions, exact steps, expected result, observed result and browser version. Reproduce from a clean session when possible. Avoid duplicate reports, unrelated edits, unnecessary formatting churn and splitting related changes across redundant pull requests.

## Branches, commits and review

Use a descriptive branch with a short project identifier. A clear commit message states what changed and why the change matters. Inspect staged content for private data and unrelated files.

From inside `QueuePilot/` create a branch in the cloned fork. Replace the example branch and message with wording that describes your actual work.

```bash
git switch -c work/queuepilot-short-description
```

Make your changes, run the tests and check the staged paths before committing.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "Describe the verified change in QueuePilot"
git push -u origin work/queuepilot-short-description
```

Open a pull request from the branch on your fork to the default branch of [jitacm/15-days-dev-javascript](https://github.com/jitacm/15-days-dev-javascript). Confirm the base repository and inspect Files changed.

Your pull request is your submission. Use this structure for the description.

```markdown
## Context
Describe the observed behavior and the conditions under which it appears.

## Changes
Explain the implementation, module boundaries and JavaScript reasoning.

## Verification
Give the reproduction steps, inputs, expected and observed values, browser details and runner totals.

## Interface evidence
Include relevant screenshots and describe keyboard and narrow-screen behavior.

## Limitations
Identify untested conditions and any relevant compatibility constraints.
```

## Responsible AI use and community conduct

Submit original work you understand. If you use an assistant, verify its output against the actual modules, review every change and run the checks independently. Avoid passing private data to external tools. Be ready to explain why your code works and how you tested it.

Respond to reviewer questions with concrete observations. Push revisions to the same branch, rerun affected checks and summarize the outcomes. Credit collaborators, discuss technical decisions respectfully and keep feedback focused on reproducible behavior.
