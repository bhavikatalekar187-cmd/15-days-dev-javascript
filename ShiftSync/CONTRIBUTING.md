# Working on ShiftSync

Welcome to the JavaScript track of the JIT ACM 15 Days Dev Challenge 2026. Begin by using the application and reading its [behavior and implementation notes](README.md). Base your work on observations you can demonstrate with a reproducible example.

## Understand the project

A manager arranging a weekly roster needs to know who is available and how many minutes each person will actually work. ShiftSync combines recurring weekday availability with dated assignments. It checks the entire proposed roster before saving, including edits to an employee who already has shifts.

Trace the following sequence in your local copy before changing behavior.

1. Move to the intended Monday and load the example only if the existing roster can be replaced.
2. Check that 12 employees and 48 shifts appear. Each six-hour block includes a 30-minute break.
3. Filter Sales and open an assignment. Move its end within the available window and save.
4. Try an overlapping assignment for the same employee. Read the message and cancel.
5. Review weekly hours and choose Print to inspect the timetable.

When discussing results, distinguish what the interface showed from what the underlying data contained. The roster holds employees and shifts in separate arrays. Employee records carry name, role, department, status, weeklyHourLimit and an availability array. Weekday zero is Monday. IDs join the arrays. The sample uses weekday abbreviations which are mapped to concrete dates when loaded.

## Development environment and fork

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with the account that owns your fork. Start in the directory where you keep repositories.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript
cd ShiftSync
code .
```

Open the folder in VS Code manually if the `code` command is unavailable. Install the Live Server extension from Extensions if needed. Open `index.html`, right-click and choose **Open with Live Server**. Use the localhost or 127.0.0.1 address shown in your browser. HTTP gives imported modules a consistent origin and allows browser requests for relative files. A double-clicked file URL can block both.

## Source navigation

Follow the listener in `js/app.js` to the function it calls. Use a breakpoint on both sides of the operation and inspect the values in scope. The file roles below describe the current layout.

- [`app.js`](js/app.js) — Handle dialogs and commit candidate data.
- [`availability.js`](js/availability.js) — Check weekday windows.
- [`calendar.js`](js/calendar.js) — Render the week and employee directory.
- [`conflictDetector.js`](js/conflictDetector.js) — Compare two intervals.
- [`dateUtils.js`](js/dateUtils.js) — Calculate dates and time keys.
- [`employees.js`](js/employees.js) — Check employee fields.
- [`shifts.js`](js/shifts.js) — Validate the complete roster.
- [`storage.js`](js/storage.js) — Serialize and recover the roster.
- [`ui.js`](js/ui.js) — Build profile and shift forms.
- [`view.js`](js/view.js) — Calculate net minutes.
- [`workingHours.js`](js/workingHours.js) — Construct text-safe DOM elements and surface messages.

## Standards for implementation

### HTML and accessibility

Use semantic sections and native form controls. Associate labels with inputs, preserve the document heading order and keep each ID unique. Verify keyboard access from the first interactive element through the result. Enter, Space and Escape should follow the native behavior of the focused control. Confirm that errors can be understood without color and remain visible when the page is zoomed.

### Layout and styling

The indigo navigation leads to a calendar with blue, amber and lavender shift blocks. Labels repeat the category in text. A horizontally scrollable timetable keeps the employee column visible on narrow screens.

Keep shared colors in the local variables file and scope component selectors to the correct region. Check the page at 360 and 390 pixels, a 768-pixel tablet width and desktop widths including 1024, 1280, 1440 and 1920 pixels. Test long text as well as short examples. A wide table may scroll inside its region. The whole document should fit the viewport.

### JavaScript modules and naming

Use relative import paths with explicit file extensions. Export the functions a caller needs and keep module state private. Use camelCase for functions and variables and PascalCase for classes. Choose names that make units and state transitions clear. Prefer const for stable bindings and let for reassignment. Describe important function parameters, return values, side effects and exceptions in JSDoc, especially when the caller must handle a rejected promise.

### Data consistency and validation

Intervals overlap when startA is earlier than endB and startB is earlier than endA. Equality at the boundary is valid. A shift from 09:00 to 17:00 spans 480 minutes. Subtract 30 minutes for a net 450. Two such shifts on separate days give 15 working hours. The break does not create a free interval for a second assignment.

Compare the record shape with [the data model](README.md#data-structures). Validate external values at the boundary and render untrusted strings with textContent or a text node. Preserve the original input if validation fails. Keep the DOM consistent with the accepted state and avoid using display labels as identifiers.

### Asynchronous work and errors

Startup restores and validates saved JSON. Each edit is applied to a structured copy. Employee department changes propagate to assigned shifts. Validation checks every affected week before the new roster replaces the previous state. A failed validation leaves the dialog open with its error.

Follow existing asynchronous boundaries. Handle rejected promises where an actionable message can reach the user. Release temporary resources when work ends. Check rapid repeated actions and a second operation after failure. Avoid registering a new listener every time a persistent view redraws.

### Storage and privacy

LocalStorage holds a JSON object under shiftsync.v1. Startup parses it and runs the same roster validator used for edits. Date and time fields represent workplace clock time without time zone conversion. A failed write surfaces an error. Use a single editing tab to avoid replacing another tab's changes.

Use demonstration identities on shared devices. Browser storage survives reload and can be read from the same origin. A printed roster contains names and working times. Share it only with the intended team.

## Verification

Run the [browser tests](tests/index.html) over the same local HTTP server. Inspect the name, expected result and actual result for each failure. Record the browser version, totals and affected cases. For a logic change, demonstrate the previous and revised behavior using equivalent inputs. Use the [manual test matrix](README.md#testing) to check the surrounding workflow.

Test the interface with a keyboard and at high zoom, then check an additional browser when available. Identify any permission prompt, unsupported API or environment you could not exercise. Report observed results separately from assumptions. Capture before and after screenshots for visible changes when they clarify the result. Remove personal information from every attachment.

## Reporting and repository activity

Review [issues](https://github.com/jitacm/15-days-dev-javascript/issues) and [open pull requests](https://github.com/jitacm/15-days-dev-javascript/pulls) before filing a report. Search by the behavior and module name. Add relevant evidence to an existing discussion if it already covers the same behavior.

Provide a concise title and include weekday, employee availability, shift times, break length, weekly limit and department filter. Describe the starting conditions, exact steps, expected result, observed result and browser version. Reproduce from a clean session when possible. Avoid duplicate reports, unrelated edits, unnecessary formatting churn and splitting related changes across redundant pull requests.

## Branches, commits and review

Use a descriptive branch with a short project identifier. A clear commit message states what changed and why the change matters. Inspect staged content for private data and unrelated files.

From inside `ShiftSync/` create a branch in the cloned fork. Replace the example branch and message with wording that describes your actual work.

```bash
git switch -c work/shiftsync-short-description
```

Make your changes, run the tests and check the staged paths before committing.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "Describe the verified change in ShiftSync"
git push -u origin work/shiftsync-short-description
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
