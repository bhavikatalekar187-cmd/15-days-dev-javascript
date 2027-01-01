# Working on FileForge

Welcome to the JavaScript track of the JIT ACM 15 Days Dev Challenge 2026. Begin by using the application and reading its [behavior and implementation notes](README.md). Base your work on observations you can demonstrate with a reproducible example.

## Understand the project

A photographer returning from an event may have three cameras using the same naming convention. FileForge reads a chosen collection, shows how the names will change and compares the original bytes locally. A repeated filename and a repeated photograph are separate decisions. The preview lets the operator see both before downloading copies.

Trace the following sequence in your local copy before changing behavior.

1. Select IMG_1023.jpg, IMG_1024.jpg and IMG_1025.jpg in that order.
2. Set Prefix to ACM_Event_ and Numbering to Replace name. Leave character case at Original.
3. Review ACM_Event_001.jpg through ACM_Event_003.jpg. The sequence uses collection order.
4. Check Duplicates for repeated bytes and return to All files. Removing an item renumbers the remaining rows.
5. Download the copies and verify that the source directory still has the original names.

When discussing results, distinguish what the interface showed from what the underlying data contained. Each in-memory record also holds a File reference outside this JSON illustration. The ID separates equal names. A successful read replaces null with a hexadecimal digest. The map groups matches by digest rather than by path.

## Development environment and fork

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with the account that owns your fork. Start in the directory where you keep repositories.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript
cd FileForge
code .
```

Open the folder in VS Code manually if the `code` command is unavailable. Install the Live Server extension from Extensions if needed. Open `index.html`, right-click and choose **Open with Live Server**. Use the localhost or 127.0.0.1 address shown in your browser. HTTP gives imported modules a consistent origin and allows browser requests for relative files. A double-clicked file URL can block both.

## Source navigation

Follow the listener in `js/app.js` to the function it calls. Use a breakpoint on both sides of the operation and inspect the values in scope. The file roles below describe the current layout.

- [`app.js`](js/app.js) — Coordinate the collection and filters.
- [`categorizer.js`](js/categorizer.js) — Match extension groups.
- [`download.js`](js/download.js) — Save approved file copies.
- [`duplicateDetector.js`](js/duplicateDetector.js) — Compute digests and group repeats.
- [`fileManager.js`](js/fileManager.js) — Describe files and coordinate readers.
- [`fileReader.js`](js/fileReader.js) — Convert FileReader events to a promise.
- [`renameEngine.js`](js/renameEngine.js) — Split and transform names.
- [`ui.js`](js/ui.js) — Render previews and status totals.
- [`utils.js`](js/utils.js) — Format binary sizes.
- [`validator.js`](js/validator.js) — Check names and collisions.
- [`view.js`](js/view.js) — Construct text-safe DOM elements and surface messages.

## Standards for implementation

### HTML and accessibility

Use semantic sections and native form controls. Associate labels with inputs, preserve the document heading order and keep each ID unique. Verify keyboard access from the first interactive element through the result. Enter, Space and Escape should follow the native behavior of the focused control. Confirm that errors can be understood without color and remain visible when the page is zoomed.

### Layout and styling

The charcoal toolbar groups selection controls. Orange emphasizes local file actions. The central table scrolls independently on narrower devices, with category filters above it and the naming form below.

Keep shared colors in the local variables file and scope component selectors to the correct region. Check the page at 360 and 390 pixels, a 768-pixel tablet width and desktop widths including 1024, 1280, 1440 and 1920 pixels. Test long text as well as short examples. A wide table may scroll inside its region. The whole document should fit the viewport.

### JavaScript modules and naming

Use relative import paths with explicit file extensions. Export the functions a caller needs and keep module state private. Use camelCase for functions and variables and PascalCase for classes. Choose names that make units and state transitions clear. Prefer const for stable bindings and let for reassignment. Describe important function parameters, return values, side effects and exceptions in JSDoc, especially when the caller must handle a rejected promise.

### Data consistency and validation

A final dot separates the suffix of a filename unless it is the leading dot of a hidden file. For IMG_1023.jpg, a replacement sequence begins at 001. Prefix ACM_Event_ yields ACM_Event_001.jpg. Two different names can map to the same digest. Two different digests may still compete for one proposed name.

Compare the record shape with [the data model](README.md#data-structures). Validate external values at the boundary and render untrusted strings with textContent or a text node. Preserve the original input if validation fails. Keep the DOM consistent with the accepted state and avoid using display labels as identifiers.

### Asynchronous work and errors

The file list is captured before the input is cleared. A shared worker cursor gives each read a different record. Individual failures are recorded on the affected row. Rendering recomputes names and conflicts across the collection before applying the active filter. Editing a rule does not reread file contents.

Follow existing asynchronous boundaries. Handle rejected promises where an actionable message can reach the user. Release temporary resources when work ends. Check rapid repeated actions and a second operation after failure. Avoid registering a new listener every time a persistent view redraws.

### Storage and privacy

The page retains files only in memory. FileReader starts after selection. Web Crypto requires a secure context. Object URLs expire after 15 seconds. Directory access requires an explicit picker grant and may be unavailable. Refresh discards the selection, leaving downloaded copies on disk.

The app does not send selected files to a remote service. A digest is a practical exact-byte identifier, not a comparison of visual similarity. File extensions describe likely categories and do not verify that a file is safe to open.

## Verification

Run the [browser tests](tests/index.html) over the same local HTTP server. Inspect the name, expected result and actual result for each failure. Record the browser version, totals and affected cases. For a logic change, demonstrate the previous and revised behavior using equivalent inputs. Use the [manual test matrix](README.md#testing) to check the surrounding workflow.

Test the interface with a keyboard and at high zoom, then check an additional browser when available. Identify any permission prompt, unsupported API or environment you could not exercise. Report observed results separately from assumptions. Capture before and after screenshots for visible changes when they clarify the result. Remove personal information from every attachment.

## Reporting and repository activity

Review [issues](https://github.com/jitacm/15-days-dev-javascript/issues) and [open pull requests](https://github.com/jitacm/15-days-dev-javascript/pulls) before filing a report. Search by the behavior and module name. Add relevant evidence to an existing discussion if it already covers the same behavior.

Provide a concise title and include file sizes, selection order, case setting, proposed names and whether any two samples contain identical bytes. Describe the starting conditions, exact steps, expected result, observed result and browser version. Reproduce from a clean session when possible. Avoid duplicate reports, unrelated edits, unnecessary formatting churn and splitting related changes across redundant pull requests.

## Branches, commits and review

Use a descriptive branch with a short project identifier. A clear commit message states what changed and why the change matters. Inspect staged content for private data and unrelated files.

From inside `FileForge/` create a branch in the cloned fork. Replace the example branch and message with wording that describes your actual work.

```bash
git switch -c work/fileforge-short-description
```

Make your changes, run the tests and check the staged paths before committing.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "Describe the verified change in FileForge"
git push -u origin work/fileforge-short-description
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
