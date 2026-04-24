# Interaction And Animation Risks

## Finding

Several custom scripts attach high-frequency event handlers or continuous observers.

Notable scripts:

- aces-cursorify.js
- aces-comparify.js
- aces-splitify.js
- aces-markmapify.js
- aces-footer-bubble.js
- aces-draggable-code-block.js
- aces-table-sorter.js

## Evidence

rg found:

- document-level mousemove, touchmove, keydown, keyup, focus, focusin, mouseleave
- requestAnimationFrame loops
- setInterval in cursorify
- MutationObserver in cursorify
- wheel and scroll handlers in markmapify
- document-level mouseup, click, dblclick in comparify and splitify

## Why It Matters

High-frequency event handlers can affect:

- scroll smoothness
- pointer responsiveness
- battery life
- low-end mobile behavior
- accessibility preferences
- page lifecycle behavior

MDN describes requestAnimationFrame as a paint-aligned animation API and notes that callbacks are usually paused in background tabs. That makes it the right primitive for animation, but only if the code uses it carefully and avoids unnecessary per-frame work.

web.dev long-task guidance emphasizes keeping work below long-task thresholds and doing as little work as possible in functions.

## Candidate Improvements

Cursor and motion:

- Gate cursorify behind a user preference.
- Disable cursorify by default on touch devices.
- Respect prefers-reduced-motion.
- Stop animation loops when hidden or unused.
- Avoid global listeners when feature DOM is absent.

Comparify and splitify:

- Use pointer events where practical.
- Attach document-level handlers only during active dragging.
- Use passive listeners for scroll/touch handlers unless preventDefault is required.
- Avoid repeated layout reads during mousemove.

Markmap:

- Initialize only when markmap elements exist.
- Avoid multiple handlers per markmap when a delegated or single-handler model works.
- Keep wheel handlers non-passive only where scale limiting requires preventDefault.

Table sorter:

- Run only when plain article tables exist.
- Avoid scanning all details summaries unless that behavior is still needed.

## Avoid Premature Optimization

- Interactive teaching features are part of the product value.
- Removing animation can reduce clarity if it teaches state transitions.
- Some non-passive handlers may be necessary for custom scroll or zoom behavior.
- A code rewrite without visual regression checks can silently damage labs.

## Validation Plan

- Use Chrome Performance panel on:
  - home
  - wiki index
  - DP article
  - lab page
  - markmap page
  - comparify or sliderify testing page

- Record:
  - long tasks over 50 ms
  - event handler cost
  - layout/recalculate style cost
  - idle CPU
  - scroll smoothness
  - console warnings for non-passive listeners

- Test:
  - prefers-reduced-motion
  - touch device emulation
  - keyboard navigation
  - page visibility changes
  - back/forward navigation

