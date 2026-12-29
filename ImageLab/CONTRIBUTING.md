# Contributing to ImageLab

## Welcome and introduction

Thanks for helping with ImageLab in the JIT ACM 15 Days Dev Challenge 2026. New features, small fixes, design changes, testing and documentation are welcome. You can contribute multiple improvements and suggest ideas beyond the table.

## Understanding the project

A student preparing a report may need a brighter photograph or a grayscale diagram without sending the file to an online service. ImageLab works directly on decoded pixels in a browser tab. Its canvas preview scales to the available space while the exported PNG retains the source dimensions. A transparent logo can therefore be checked against the tiled workspace before download.

Read the immutable source and preserve alpha when applying color changes. Start with the [current behavior](README.md#user-instructions) and the [core functions](README.md#core-functions). Try the interactions in a browser before making changes.

## Contribution opportunities

Difficulty is a guide to the expected work. Suggested paths are relative to `ImageLab/`. Each outcome describes something a reviewer should be able to observe.

| Contribution | Description | Expected outcome | Suggested files | Difficulty |
| --- | --- | --- | --- | --- |
| Image cropping | Select a bounded rectangle | Export matches the selected source pixels | index.html, script.js | Advanced |
| Image resizing | Specify target dimensions | Proportions remain consistent when locked | index.html, script.js | Intermediate |
| Image rotation | Rotate in quarter turns | Portrait and landscape dimensions exchange correctly | index.html, script.js | Intermediate |
| Horizontal flipping | Mirror each row | Left and right corners trade places | index.html, script.js | Beginner |
| Vertical flipping | Reverse row order | Top and bottom corners trade places | index.html, script.js | Beginner |
| Contrast adjustment | Adjust distance from middle gray | Neutral settings preserve every channel | index.html, style.css, script.js | Intermediate |
| Saturation adjustment | Control color intensity | Zero intensity produces neutral pixels | index.html, script.js | Intermediate |
| Hue adjustment | Shift color angles | A full turn restores the starting colors | index.html, script.js | Advanced |
| Blur filters | Average neighboring pixels | Edges stay free of dark borders | index.html, script.js | Advanced |
| Sharpen filters | Enhance local edges | Flat regions retain their original tone | index.html, script.js | Advanced |
| Sepia filters | Apply a warm vintage palette | Alpha values remain unchanged | index.html, script.js | Beginner |
| Invert colors | Reverse each color channel | Two inversions restore the input | index.html, style.css, script.js | Beginner |
| Temperature adjustment | Balance warm and cool channels | The midpoint produces no adjustment | index.html, script.js | Intermediate |
| Custom filter presets | Save a combination of controls | Reapplying a preset gives identical pixels | index.html, script.js | Intermediate |
| Image compression | Compare output sizes before saving | The estimate identifies the selected format | index.html, script.js | Advanced |
| JPEG export | Choose a background for transparent pixels | The output opens as a valid JPEG | index.html, script.js | Intermediate |
| WebP export | Check browser encoder availability | Unsupported browsers explain the fallback | index.html, script.js | Intermediate |
| Export quality selection | Add a lossy quality control | The setting applies exclusively to compatible formats | index.html, script.js | Intermediate |
| Text overlay | Place captions at source coordinates | Downloaded captions align with the preview | index.html, script.js | Intermediate |
| Custom watermarking | Offer adjustable watermark opacity | Underlying details remain visible | index.html, script.js | Intermediate |
| Drawing tools | Draw strokes across the scaled preview | Pointer positions align with exported strokes | index.html, script.js | Advanced |
| Eraser tool | Remove portions of a drawing layer | Original pixels remain available | index.html, script.js | Intermediate |
| Color picker | Sample a pixel from the preview | The readout matches the source coordinates | index.html, style.css, script.js | Beginner |
| Shape drawing | Add rectangles and circles | Shapes export at the intended scale | index.html, script.js | Intermediate |
| Undo functionality | Reverse the most recent edit | The earlier pixel state returns | index.html, script.js | Advanced |
| Redo functionality | Replay undone edits | New edits invalidate stale redo actions | index.html, script.js | Advanced |
| Editing history | List applied adjustments | Reset clears the active edit list | index.html, script.js | Intermediate |
| Before-and-after comparison | Compare source and output at equal scale | The comparison leaves export unchanged | index.html, script.js | Intermediate |
| Drag-and-drop uploading | Accept dropped local files | Existing file limits still apply | index.html, script.js | Intermediate |
| Image zoom | Magnify the canvas preview | Export dimensions remain unchanged | index.html, script.js | Intermediate |
| Pan controls | Move a zoomed viewport | The image can always return to center | index.html, script.js | Intermediate |
| Batch image editing | Process a local queue of files | Failed items do not discard successful outputs | index.html, script.js | Advanced |
| Keyboard shortcuts | Document reset and export keys | Slider arrow keys still work | index.html, script.js | Beginner |
| Light and dark themes | Provide a lighter workspace | Transparency remains recognizable in both themes | index.html, style.css, script.js | Intermediate |
| Performance optimization | Measure frame latency on large images | Slow adjustments cannot overwrite newer edits | index.html, script.js | Advanced |
| Mobile touch support | Enlarge touch targets for sliders | A finger can adjust brightness without scrolling sideways | index.html, style.css, script.js | Intermediate |
| Accessibility improvements | Label preview changes for screen readers | Filter state is available without inspecting pixels | index.html, style.css, script.js | Beginner |
| Reproduction guide | Document the difference between preview and output resolution | A reader can verify the behavior with sample data | README.md | Beginner |
| Code organization | Separate rendering from updates in loadImage | Existing user actions still pass the regression checks | script.js | Intermediate |

## Local development setup

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with your GitHub username in the commands below.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript/ImageLab
git switch -c feature/imagelab-image-cropping
```

Open `index.html` directly or use Live Server from VS Code. Verify that the starting version behaves as described in the README. No build step is needed.

## Understanding the folder structure

- [`index.html`](index.html) — Defines the page structure, visible instructions, controls and labels. Loads local scripts in order.
- [`style.css`](style.css) — Keep the checkerboard behind transparent pixels. Responsive rules adjust spacing and typography.
- [`script.js`](script.js) — Connects browser events to the application state and renders changes. Start with loadImage to trace the main interaction.
- [`assets/favicon.svg`](assets/favicon.svg) — Local vector mark used by the browser tab and heading.
- [`README.md`](README.md) — Explains usage, current behavior and test expectations.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — Lists development ideas, review checks and the Git workflow.

## HTML development guidelines

Use native buttons, labels and form controls. Keep IDs unique and update the matching listener whenever an ID changes. Explain the purpose of controls in visible language. Make validation messages available next to the action that caused them.

## CSS styling guidelines

Keep the checkerboard behind transparent pixels. Test at 320, 768 and 1280 CSS pixels as well as increased text size. Inspect wrapping, focus rings and spacing around the most crowded part of the interface. Keep styles local to this directory.

## JavaScript coding guidelines

Read the immutable source and preserve alpha when applying color changes. Use descriptive function names and predictable return values. Attach listeners during initialization and insert user text through textContent. If the public behavior of a function changes, update the [function table](README.md#core-functions).

## Feature development guidelines

Describe the proposed interaction, what changes in memory and what the user sees after cancellation or repeated input. Preserve these existing boundaries unless your change explicitly addresses them.

One frame is edited at a time. Large images require memory for several pixel buffers. PNG output carries the rendered pixels and may omit original metadata.

## Bug reporting guidelines

Provide a short title, browser version, device, reproducible steps, expected result and actual result. Include sample dimensions, format, slider position and expected pixel values. Report console errors with private paths and personal details removed.

## UI and interaction improvements

Keep the checkerboard behind transparent pixels. Check the empty or initial state, ordinary use and recovery after an interrupted action. Include before and after views in your pull request when they help reviewers understand the change.

## Accessibility guidelines

Check file selection, slider labels and disabled toolbar state. Tab through controls in reading order. Test Enter and Space on buttons, preserve visible focus and pair color changes with meaningful text. Explain any interaction that depends on precise pointer movement.

## Performance optimization

Measure time spent copying large pixel arrays during slider movement. Compare the same input before and after changing the code. Record the browser, device, input size and timings. Verify that previously correct results stay identical after the optimization.

## Documentation guidelines

Explain the difference between preview and output resolution. Include a short reproducible example and distinguish implemented behavior from proposals. Keep Markdown links relative and verify them from this directory. Move completed ideas into the feature documentation when applicable.

## Testing requirements

- Open a transparent PNG → the checkerboard shows through.
- Move the slider repeatedly to zero → the same colors return.
- Toggle grayscale → red, green and blue match.
- Reset and download → the original resolution is retained.
- Choose a damaged file → the editor displays a warning.

Repeat relevant tests with keyboard input and touch-sized controls. Check the browser console and describe any browser or device you could not test. For a bug fix, include the original failing case and how to verify the corrected result.

## GitHub contribution workflow

1. Follow the [local setup](#local-development-setup) to fork, clone and create a branch.
2. Implement your changes inside `ImageLab/`. Run the application and repeat the checks above.
3. Inspect the changed paths and staged diff from inside the project folder. Adjust the example message and branch name to match your work.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "feat: implement canvas image cropping"
git push -u origin feature/imagelab-image-cropping
```

4. Open a pull request from your fork to the default branch of [jitacm/15-days-dev-javascript](https://github.com/jitacm/15-days-dev-javascript). Check the base repository and review the Files changed tab.
5. Respond to maintainer feedback and push follow-up commits to the same branch. Your GitHub pull request is your submission.

## Branch naming guidelines

Use a short descriptive path such as `feature/imagelab-image-cropping`. Other examples include `fix/imagelab-validation` and `docs/imagelab-usage`.

## Commit message guidelines

Use a verb that tells reviewers what changed. Examples include `feat: implement canvas image cropping`, `docs: explain ImageLab test cases` and `style: improve ImageLab layout on narrow screens`.

## Pull request guidelines

Name the project and summarize the changes. Describe the original behavior, your implementation, how to reproduce the result and any remaining limitations. Link related discussions where useful. For visible changes include screenshots when they clarify the result.

## Pull request checklist

- [ ] The app opens directly and the new behavior works.
- [ ] Existing interactions and input validation still work.
- [ ] The console has no new errors and the HTML remains valid.
- [ ] Phone, tablet and desktop layouts remain usable.
- [ ] Keyboard focus and labels are clear.
- [ ] Code is readable and consistently formatted.
- [ ] Relevant documentation and examples are current.
- [ ] Visual changes have supporting screenshots where useful.
- [ ] The diff excludes unnecessary dependencies and temporary files.
- [ ] No credentials, confidential information or private test data appear.

## Suggested future improvements

- **Image resizing** — Specify target dimensions. Proportions remain consistent when locked.
- **Image rotation** — Rotate in quarter turns. Portrait and landscape dimensions exchange correctly.
- **Horizontal flipping** — Mirror each row. Left and right corners trade places.
- **Vertical flipping** — Reverse row order. Top and bottom corners trade places.

## Community conduct

Treat other participants with respect. Explain technical concerns through reproducible examples, acknowledge earlier work and give people room to ask questions. Keep discussion relevant to the project. Choose images you have permission to edit. The workspace keeps its pixels in memory. Downloaded copies remain on the device after closing the page. Use synthetic color samples when reporting visual issues.
