![Calendar and scheduling team](assets/images/banner.webp)

# ShiftSync — Employee Shift and Availability Management System

**Bring your entire team's schedule together.**

JavaScript · JIT ACM Student Chapter · 15 Days Dev Challenge 2026

## Contents

[Overview](#overview) · [Behavior](#existing-features) · [Modules](#directory-structure) · [Logic](#algorithms-and-business-logic) · [Setup](#installation-and-local-setup) · [Walkthrough](#worked-example) · [Testing](#testing) · [Contributing](#contributing)

## Overview

A manager arranging a weekly roster needs to know who is available and how many minutes each person will actually work. ShiftSync combines recurring weekday availability with dated assignments. It checks the entire proposed roster before saving, including edits to an employee who already has shifts.

## Problem statement

Restaurants, retail stores, college committees and small organizations frequently experience difficulties coordinating employee shifts. Manual scheduling can result in overlapping assignments, unavailable employees being assigned to shifts and incorrect working-hour calculations. Develop a browser-based weekly shift management application that allows managers to organize employees, record their availability, assign working shifts and identify scheduling conflicts.

## Objectives

Keep the calendar and hours summary consistent. Reject conflicts without changing earlier assignments. Use dates, half-open time intervals and derived totals to understand scheduling decisions.

## Existing features

**Build a team**  
Employee opens a registration dialog with name, role, department and weekly limit. Check available weekdays and set the time range for each. The directory summarizes recurring windows and opens the same form for edits.

**Load examples**  
Load sample week replaces the full saved roster after confirmation. The fictional team contains twelve employees in Sales, Operations and Support. Four shifts per person are assigned relative to the visible Monday.

**Navigate**  
Previous and next move seven days. Filter by department to update counts, calendar rows, working hours and directory. A successful edit returns the filter to all departments.

**Assign work**  
Add Shift lists registered employees. Select a date, start, end, break and category. Morning, Afternoon and Evening identify blocks visually. Click a shift to edit it or confirm removal.

**Check time**  
Hours subtract break minutes. Daily labels appear below assigned blocks. Weekly totals show each person's limit. Validation prevents assignments outside availability, overlapping entries, invalid breaks and weekly overload.

**Print**  
Print uses a landscape stylesheet for the current timetable and hides editing tools. Check the selected week and department before opening print preview.

## Technology stack

| Technology | Purpose | Application use | Browser interface |
| --- | --- | --- | --- |
| HTML and CSS | Present the workspace | Responsive controls and readable values | DOM, media queries |
| JavaScript modules | Separate decisions from display | Calendar intervals | ES module loader |
| Native APIs | Handle browser operations | Bring your entire team's schedule together. | Date, FormData, localStorage |

## Core JavaScript concepts

Date arithmetic treats a date as a calendar key. UTC day steps prevent local clock changes from moving a weekday. Higher-order functions such as filter and reduce transform arrays without changing saved assignments. An employee nests availability records. Delegated clicks on the planner use data attributes to identify a shift even when the click lands on its time label.

The following example uses the module bindings described below. The final expression shows the expected result.

```js
const a = {startTime:"09:00",endTime:"12:00"}
overlaps(a,{startTime:"12:00",endTime:"15:00"}) // false
duration({...a,breakMinutes:15}) // 165
```

## Application architecture

```mermaid
flowchart TD
  n0["Form submission"] --> n1
  n1["Candidate roster"] --> n2
  n2["Validate assignments"] --> n3
  n3["Save JSON"] --> n4
  n4["Render week"]
```

Startup restores and validates saved JSON. Each edit is applied to a structured copy. Employee department changes propagate to assigned shifts. Validation checks every affected week before the new roster replaces the previous state. A failed validation leaves the dialog open with its error.

## Directory structure

```text
ShiftSync/
├── assets/
│   ├── icons/
│   │   ├── add.svg
│   │   ├── clear.svg
│   │   └── go.svg
│   ├── images/
│   │   ├── banner.webp
│   │   ├── empty.webp
│   │   └── hero.webp
│   ├── favicon.svg
│   └── logo.svg
├── css/
│   ├── calendar.css
│   ├── print.css
│   ├── responsive.css
│   ├── style.css
│   └── variables.css
├── data/
│   └── sampleData.json
├── js/
│   ├── app.js
│   ├── availability.js
│   ├── calendar.js
│   ├── conflictDetector.js
│   ├── dateUtils.js
│   ├── employees.js
│   ├── shifts.js
│   ├── storage.js
│   ├── ui.js
│   ├── view.js
│   └── workingHours.js
├── tests/
│   ├── index.html
│   ├── schedule.test.js
│   └── testRunner.js
├── CONTRIBUTING.md
├── README.md
└── index.html
```

The entry page loads `js/app.js`. CSS variables define the palette, style rules handle the base layout and responsive rules adapt it for smaller screens. Local images supply the documentation banner, introductory illustration and empty view. The SVG marks identify the app and controls. [sampleData.json](data/sampleData.json) carries the fictional roster. The print stylesheet isolates the selected week.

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

## Data structures

```json
{"shiftId":"E001-0","employeeId":"E001","date":"2026-12-28","startTime":"07:00","endTime":"13:00","department":"Sales","shiftType":"Morning","breakMinutes":30}
```

The roster holds employees and shifts in separate arrays. Employee records carry name, role, department, status, weeklyHourLimit and an availability array. Weekday zero is Monday. IDs join the arrays. The sample uses weekday abbreviations which are mapped to concrete dates when loaded.

## Core functions

| Name | Source | Parameters | Return | Responsibility |
| --- | --- | --- | --- | --- |
| `monday` | [`dateUtils.js`](js/dateUtils.js) | date string | ISO date | Locate the start of a week |
| `duration` | [`workingHours.js`](js/workingHours.js) | shift | Minutes | Subtract the break |
| `total` | [`workingHours.js`](js/workingHours.js) | rows | Minutes | Sum paid time |
| `available` | [`availability.js`](js/availability.js) | person, shift | Boolean | Check a recurring window |
| `overlaps` | [`conflictDetector.js`](js/conflictDetector.js) | a, b | Boolean | Check interval intersection |
| `validate` | [`shifts.js`](js/shifts.js) | data | Roster or exception | Enforce rules before persistence |

## Algorithms and business logic

Intervals overlap when startA is earlier than endB and startB is earlier than endA. Equality at the boundary is valid. A shift from 09:00 to 17:00 spans 480 minutes. Subtract 30 minutes for a net 450. Two such shifts on separate days give 15 working hours. The break does not create a free interval for a second assignment.

```text
group by employee and Monday
validate weekday availability and positive duration
reject intersections and excess weekly minutes
save and render the accepted copy
```

For n shifts, grouping uses O(n) auxiliary space. A week containing k shifts for a person takes O(k²) comparisons in the worst case because each assignment checks the preceding assignments. Rendering scans the visible shifts for each employee.

## Browser APIs and data storage

LocalStorage holds a JSON object under shiftsync.v1. Startup parses it and runs the same roster validator used for edits. Date and time fields represent workplace clock time without time zone conversion. A failed write surfaces an error. Use a single editing tab to avoid replacing another tab's changes.

## Interface and design

The indigo navigation leads to a calendar with blue, amber and lavender shift blocks. Labels repeat the category in text. A horizontally scrollable timetable keeps the employee column visible on narrow screens. System fonts keep controls consistent across platforms. Monospace text is used for technical values. Tab through interactive elements to check the visible focus ring.

## System requirements

Use a recent desktop browser, VS Code with Live Server and Git for the fork workflow. Run on localhost or HTTPS for permission-sensitive browser APIs. The application has no external package dependencies.

## Installation and local setup

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with the account that owns your fork. Start in the directory where you keep repositories.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript
cd ShiftSync
code .
```

Open the folder in VS Code manually if the `code` command is unavailable. Install the Live Server extension from Extensions if needed. Open `index.html`, right-click and choose **Open with Live Server**. Use the localhost or 127.0.0.1 address shown in your browser. HTTP gives imported modules a consistent origin and allows browser requests for relative files. A double-clicked file URL can block both.

## How to use the application

1. Move to the intended Monday and load the example only if the existing roster can be replaced.
2. Check that 12 employees and 48 shifts appear. Each six-hour block includes a 30-minute break.
3. Filter Sales and open an assignment. Move its end within the available window and save.
4. Try an overlapping assignment for the same employee. Read the message and cancel.
5. Review weekly hours and choose Print to inspect the timetable.

## Worked example

A supervisor loads the week for twelve employees. Each person has four shifts of 330 working minutes. The overview therefore shows 48 shifts and 264 working hours. The four-person Sales filter shows 88 hours.

## Testing

Open [the browser runner](tests/index.html) from Live Server. The test module imports application functions and passes cases to `testRunner.js`. Wait for the summary, compare expected and actual values, then reload to rerun. The runner contains eleven checks. The following manual scenarios cover additional interactions. Use disposable local data for destructive checks.

| ID | Check | Input or action | Expected behavior |
| --- | --- | --- | --- |
| 01 | Sample | Load example roster | 12 people and 48 assignments |
| 02 | Daily hours | Six hours with 30 minute break | 5h 30m |
| 03 | Weekly totals | Four sample assignments | 22h per employee |
| 04 | Navigate | Next week then previous | Original schedule returns |
| 05 | Department | Sales sample filter | Four employees |
| 06 | Registration | New name, role and valid times | Directory gains a profile |
| 07 | Whitespace | Name of spaces | Profile rejected |
| 08 | Availability | Close an assigned day | Conflicting profile edit is rejected |
| 09 | Overnight | 22:00 to 06:00 | Same-day warning |
| 10 | Break | 60 minutes on an hour shift | Rejected |
| 11 | Overlap | 09:00–12:00 then 11:00–13:00 | Overlap warning for same person |
| 12 | Adjacent | 09:00–12:00 then 12:00–13:00 within availability | Both accepted with valid breaks |
| 13 | Limit | Lower sample weekly limit to 10 | Rejected |
| 14 | Remove | Confirm an assignment removal | Totals drop after refresh |
| 15 | Print | Open preview | Calendar prints without edit controls |

## Troubleshooting

If a shift is rejected, inspect the selected employee's day, break, other shifts and weekly limit. End must be later on the same date. When sample loading fails check the data folder and server address. Saved assignments are validated even outside the visible week.

For a blank workspace open Developer Tools and look for failed module requests. Check the case of each path and make sure the server root contains this project's index file. A response beginning with HTML instead of JavaScript usually indicates the wrong route. Reload after correcting the server root.

## Browser compatibility

The included runner passed in headless Chromium 131 using a local HTTP server. Width checks included 360, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels. Current Edge, Firefox and Safari are expected to support the main module-based interface but were not independently tested. Browser permissions and operating-system dialogs vary.

## Privacy and security

Use demonstration identities on shared devices. Browser storage survives reload and can be read from the same origin. A printed roster contains names and working times. Share it only with the intended team.

## Git and GitHub workflow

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

## Contributing

Read the [project guide](CONTRIBUTING.md) before submitting. Include the relevant inputs and observed behavior. Your pull request is your submission.

## References

- [MDN · Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN · JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

## Acknowledgements

JIT ACM Student Chapter · 15 Days Dev Challenge 2026. The original banner and in-app illustrations were generated for ShiftSync. Its local vector symbols accompany the interface.
