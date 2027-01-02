# Working on ConfigDiff

Welcome to the JavaScript track of the JIT ACM 15 Days Dev Challenge 2026. Begin by using the application and reading its [behavior and implementation notes](README.md). Base your work on observations you can demonstrate with a reproducible example.

## Understand the project

When a deployment behaves differently from a local build, two configuration documents can look almost identical. ConfigDiff parses both inputs in the browser and traces the changes to their exact locations. A reviewer can distinguish a removed setting from one whose value became null, or a numeric setting from a string with the same digits.

Trace the following sequence in your local copy before changing behavior.

1. Choose Load sample and inspect the two Campus Studio versions.
2. Press Compare. Open server to see the port change from 3000 to 5000.
3. Expand ui and inspect fontSize. The number 14 became the string 14px, so this is a type change.
4. Inspect oldBanner and locale. The former was present with null and was removed. The latter was added.
5. Format both inputs and compare again. Whitespace changes leave the totals unchanged.

When discussing results, distinguish what the interface showed from what the underlying data contained. String segments are keys and numeric segments are array indices. The renderer quotes keys in bracket notation, so a literal dot cannot be mistaken for nesting. A branch holds children. An absent side of a change is omitted from the record and displayed as (absent).

## Development environment and fork

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with the account that owns your fork. Start in the directory where you keep repositories.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript
cd ConfigDiff
code .
```

Open the folder in VS Code manually if the `code` command is unavailable. Install the Live Server extension from Extensions if needed. Open `index.html`, right-click and choose **Open with Live Server**. Use the localhost or 127.0.0.1 address shown in your browser. HTTP gives imported modules a consistent origin and allows browser requests for relative files. A double-clicked file URL can block both.

## Source navigation

Follow the listener in `js/app.js` to the function it calls. Use a breakpoint on both sides of the operation and inspect the values in scope. The file roles below describe the current layout.

- [`app.js`](js/app.js) — Bind dual editor actions.
- [`diffEngine.js`](js/diffEngine.js) — Build the comparison tree.
- [`editor.js`](js/editor.js) — Manage input and line numbers.
- [`fileHandler.js`](js/fileHandler.js) — Read local files and fetch samples.
- [`formatter.js`](js/formatter.js) — Indent valid documents.
- [`parser.js`](js/parser.js) — Parse and validate text.
- [`statistics.js`](js/statistics.js) — Count differences.
- [`treeRenderer.js`](js/treeRenderer.js) — Render expandable results.
- [`utils.js`](js/utils.js) — Identify kinds, paths and debounce.
- [`validator.js`](js/validator.js) — Limit structure and numerical range.
- [`view.js`](js/view.js) — Construct text-safe DOM elements and surface messages.

## Standards for implementation

### HTML and accessibility

Use semantic sections and native form controls. Associate labels with inputs, preserve the document heading order and keep each ID unique. Verify keyboard access from the first interactive element through the result. Enter, Space and Escape should follow the native behavior of the focused control. Confirm that errors can be understood without color and remain visible when the page is zoomed.

### Layout and styling

A graphite workspace holds two equally sized monospace editors. They stack on phones. Green, red, amber and purple indicators have written classifications. Native disclosure elements support keyboard inspection.

Keep shared colors in the local variables file and scope component selectors to the correct region. Check the page at 360 and 390 pixels, a 768-pixel tablet width and desktop widths including 1024, 1280, 1440 and 1920 pixels. Test long text as well as short examples. A wide table may scroll inside its region. The whole document should fit the viewport.

### JavaScript modules and naming

Use relative import paths with explicit file extensions. Export the functions a caller needs and keep module state private. Use camelCase for functions and variables and PascalCase for classes. Choose names that make units and state transitions clear. Prefer const for stable bindings and let for reassignment. Describe important function parameters, return values, side effects and exceptions in JSDoc, especially when the caller must handle a rejected promise.

### Data consistency and validation

Compare kinds first. If the kinds differ, report a type change. For equal primitive kinds compare values directly. For objects compare the union of keys and recurse only on shared entries. Arrays use numeric positions. Reversing [1,2] to [2,1] yields two modified values. Adding an entire new object counts as one addition at its parent key.

Compare the record shape with [the data model](README.md#data-structures). Validate external values at the boundary and render untrusted strings with textContent or a text node. Preserve the original input if validation fails. Keep the DOM consistent with the accepted state and avoid using display labels as identifiers.

### Asynchronous work and errors

The editor factory clones a template for each side and captures its textarea and gutter in a closure. An input listener invalidates old comparisons immediately while a debounce delays syntax feedback. Compare performs fresh synchronous parsing even if that delay is pending. Imported values and errors are written through text nodes.

Follow existing asynchronous boundaries. Handle rejected promises where an actionable message can reach the user. Release temporary resources when work ends. Check rapid repeated actions and a second operation after failure. Avoid registering a new listener every time a persistent view redraws.

### Storage and privacy

Inputs remain in the current tab. No document is saved to browser storage. Each editor accepts 250,000 UTF-16 code units and each parsed input is limited to 5,000 nodes and 50 levels counting the root. Files also have a 1 MB byte limit. Clipboard writes depend on browser permission. Parsing uses native JSON number precision and retains the final instance of a repeated key.

Use synthetic configuration data. Imports and comparisons run locally. A copied document is visible to the system clipboard. Never paste credentials into an issue report. Untrusted property names are displayed as plain text and never evaluated.

## Verification

Run the [browser tests](tests/index.html) over the same local HTTP server. Inspect the name, expected result and actual result for each failure. Record the browser version, totals and affected cases. For a logic change, demonstrate the previous and revised behavior using equivalent inputs. Use the [manual test matrix](README.md#testing) to check the surrounding workflow.

Test the interface with a keyboard and at high zoom, then check an additional browser when available. Identify any permission prompt, unsupported API or environment you could not exercise. Report observed results separately from assumptions. Capture before and after screenshots for visible changes when they clarify the result. Remove personal information from every attachment.

## Reporting and repository activity

Review [issues](https://github.com/jitacm/15-days-dev-javascript/issues) and [open pull requests](https://github.com/jitacm/15-days-dev-javascript/pulls) before filing a report. Search by the behavior and module name. Add relevant evidence to an existing discussion if it already covers the same behavior.

Provide a concise title and include minimal documents, the exact property path, the observed count and the expected classification. Describe the starting conditions, exact steps, expected result, observed result and browser version. Reproduce from a clean session when possible. Avoid duplicate reports, unrelated edits, unnecessary formatting churn and splitting related changes across redundant pull requests.

## Branches, commits and review

Use a descriptive branch with a short project identifier. A clear commit message states what changed and why the change matters. Inspect staged content for private data and unrelated files.

From inside `ConfigDiff/` create a branch in the cloned fork. Replace the example branch and message with wording that describes your actual work.

```bash
git switch -c work/configdiff-short-description
```

Make your changes, run the tests and check the staged paths before committing.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "Describe the verified change in ConfigDiff"
git push -u origin work/configdiff-short-description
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
