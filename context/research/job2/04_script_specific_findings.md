# Script Specific Findings

Status: completed as research

## aces-mermaid.js

Current behavior:

- Appends Mermaid from unpkg immediately.
- Loads on every page.
- Logs `mermaid` to console after load.
- Renders on DOMContentLoaded.
- Uses a custom shadow DOM approach.

Risks:

- Remote load happens before feature detection.
- Normal pages pay for Mermaid support.
- CDN failure can affect the script path.
- `if (!mermaid) return;` can be unsafe if `mermaid` is undeclared after a load failure.
- Silent rendering errors hide broken diagrams.

Decision:

- Replace later with detector-first loading and `mermaid.run`.

## aces-markmapify.js

Current behavior:

- Loads `markmap-view` and `markmap-lib` from unpkg immediately.
- Waits 272 ms before setup.
- Queries `.markmapify` and `details.markmap`.
- Adds many mouse, wheel, scroll, and legacy mousewheel handlers per Markmap.

Risks:

- Remote libraries load on every page.
- Setup runs after a timer rather than a reliable library or DOM state.
- `markmapPrettier()` is called without binding, so `this.querySelectorAll` can fail.
- `event.stopimmediatepropagation()` uses the wrong casing for the standard method name.
- High-frequency handlers can multiply on pages with several Markmaps.

Decision:

- Replace later with detector-first Markmap loading, first-open rendering for hidden blocks, and minimal event hooks.

## aces-comparify.js

Current behavior:

- Transforms each `details.comparify`.
- Assumes `.tabbed-content`, `.tabbed-labels`, and at least two children exist.
- Reads `offsetHeight`, `offsetWidth`, and `getBoundingClientRect`.
- Adds document-level `mouseup`, `click`, `dblclick`, and `mousemove` handlers per slider.

Risks:

- A malformed comparify block can throw and prevent later scripts from running.
- Document mousemove height updates are too broad.
- Global listeners multiply with each comparify block.
- Nested comparify tests are present in `docs/wiki/testing/comparify.md`, which increases edge case risk.

Decision:

- Keep only as a lab or testing feature until it has guards and event lifecycle cleanup.

## aces-sliderify.js

Current behavior:

- Searches for `details.sliderify`.
- Reads tabbed content but does not use it.
- Replaces the block with hardcoded sample slides.
- Injects remote Cloudinary images.

Risks:

- No current source marker was found by the scan.
- The script can overwrite authored content.
- Remote images add privacy, reliability, and performance risk.
- The CSS implies Swiper classes, but no Swiper dependency is visible in the global JS list.

Decision:

- Disable or keep lab-only later. Rebuild only if there is a concrete authoring format.

## aces-splitify.js

Current behavior:

- Exists in `docs/assets/javascripts`.
- Closely resembles a comparison slider script.
- Is not included in current `yml/js.yml`.
- The testing page named `sliderify.md` contains splitify content.

Risks:

- The tested feature and configured feature do not match.
- A future maintainer may tune sliderify while the authored content is actually splitify.
- If splitify is re-enabled later, it will need the same structural guards and event lifecycle cleanup as comparify.

Decision:

- Resolve naming and ownership before enabling. Treat as a lab feature.

## aces-containify.js

Current behavior:

- Selects `.containify`.
- Clones content from details into a new div structure.
- Replaces the original details element.

Risks:

- Removes native details semantics.
- Removes native toggle state.
- Hover-driven reveal does not cover touch and keyboard well.
- Cloning content can duplicate IDs or interactive descendants if future content gets complex.

Decision:

- Redesign later around native details or replace with static card markup.

## aces-table-sorter.js

Current behavior:

- On DOMContentLoaded, selects all `article table:not([class])`.
- Calls `new Tablesort(table)`.
- Includes a details polyfill for unsupported browsers.

Risks:

- Tablesort must be globally available.
- Every unclassed article table becomes sortable.
- Sorting all tables may be wrong for teaching tables where row order carries meaning.
- Details polyfill may be obsolete for the target browser set and should be validated.

Decision:

- Later require explicit sortable markers and load Tablesort only when those markers exist.

## progress-bar.js

Current behavior:

- Uses jQuery to add color classes to meter elements.
- jQuery is globally included.

Risks:

- A 96,383-byte local jQuery file supports a very small behavior.

Decision:

- Rewrite later in plain JavaScript before removing global jQuery.

## aces-cursorify.js

Current behavior:

- Adds global mouse, touch, keyboard, visibility, focus, and interval behavior.
- Runs animation frames continuously.
- Creates cursor trail DOM.

Risks:

- This is not a visualization plugin, but it affects runtime performance across all pages.
- It should be controlled by user preference, reduced motion, and page type.

Decision:

- Keep in the performance queue for the later runtime interaction job.
