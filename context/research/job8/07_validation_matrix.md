# Validation Matrix

## Before Implementation

- Count generated pages that include cursor, footer bubble, focusify, and comparify markers.
- Count listeners, timers, and observers in custom runtime scripts.
- Confirm which motion styles already include reduced-motion coverage.
- Confirm whether generated `site` is fresh before treating it as final evidence.

## After Motion Gating

- Direct-load the home page, a normal article page, a lab page, and a testing page.
- Confirm decorative cursor and footer effects stay off on pages where they are no longer intended.
- Confirm reduced-motion mode disables all non-essential visual motion covered by the patch.
- Confirm touch scrolling stays smooth on pages that still bind touch listeners.
- Confirm pages without decorative motion still preserve all functional controls.

## After Cursorify Changes

- Confirm no duplicate global listeners appear after tab hide and restore.
- Confirm no polling timer remains if the feature moves to event-driven behavior.
- Confirm resize no longer sends invalid pointer data.
- Confirm cursor effects do not initialize on coarse-pointer or reduced-motion contexts when gated off.

## After Header Tooltip Changes

- Confirm header controls still explain themselves on keyboard focus and pointer hover.
- Confirm no follow-cursor behavior remains unless deliberately kept.
- Confirm tooltips and controls still work after internal navigation if instant loading is enabled later.

## After Footer Bubble Changes

- Confirm pointer movement near the footer no longer floods the DOM.
- Confirm no global `window.onmousemove` assignment remains.
- Confirm reduced-motion behavior still disables the effect fully.

## Stop Conditions

- Any content control becomes unusable without decorative motion.
- Any runtime patch breaks navigation or page rendering after page transitions.
- Any touch patch causes scrolling or pinch behavior to regress.
- Any reduced-motion path still leaves obvious decorative infinite animation running.
