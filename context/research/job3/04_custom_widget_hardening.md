# Custom Widget Hardening

Status: completed as research

## Comparify

Current risks:

- Assumes `.tabbed-content` exists.
- Assumes `.tabbed-labels` exists.
- Assumes at least two children in both areas.
- Installs document-level listeners per slider.
- Recalculates height on document mousemove.
- Has unused functions with variable ordering issues.

Later guard contract:

- If required structure is missing, leave original details unchanged.
- Add `data-aces-init="comparify"` after transformation.
- Use pointer events where possible.
- Attach document-level move and up listeners only during active drag.
- Use AbortController for active drag listener cleanup.
- Use ResizeObserver to recalculate height when content changes.
- Respect reduced motion for thumb animation.

Acceptance:

- No console error on malformed testing blocks.
- Nested testing blocks do not double-transform.
- Drag works with mouse.
- Touch support is either implemented or explicitly disabled with fallback.

## Splitify

Current risks:

- `docs/wiki/testing/sliderify.md` contains splitify tests.
- `aces-splitify.js` exists but is not configured.
- `aces-sliderify.js` is configured but has no detected source markers.

Later guard contract:

- Decide whether the feature name is splitify or sliderify.
- Match navigation, source markers, JS, and CSS names.
- Apply the same structure guards as comparify.
- Keep lab-only until naming and behavior are stable.

Acceptance:

- One feature name appears in nav, source, JS, CSS, and research.
- No remote demo assets.
- Normal pages do not run splitify or sliderify work.

## Sliderify

Current risks:

- Injects fixed demo content.
- Uses remote Cloudinary images.
- Uses Swiper-like class names without visible Swiper dependency.
- Does not consume authored tab content.

Later guard contract:

- Keep disabled until an authoring model exists.
- Remove remote demo images before production.
- If kept, use local assets and explicit content mapping.

Acceptance:

- No Cloudinary request in production.
- Authored content survives transformation.
- Missing dependency cannot break unrelated pages.

## Containify

Current risks:

- Replaces native details with divs.
- Uses hover-driven reveal.
- Clones child nodes.
- Can duplicate IDs if future content gets complex.

Later guard contract:

- Keep native details as the base.
- Use CSS around `details.containify` and `details[open]`.
- Use `toggle` for first-open expensive work only if needed.
- If the goal is metadata cards, move away from details in content source rather than transforming it at runtime.

Acceptance:

- Keyboard open and close works.
- Touch open and close works.
- JavaScript disabled leaves content accessible.

## Progress Bar And jQuery

Current risks:

- jQuery is 96,383 bytes.
- Current evidence shows only `progress-bar.js` uses it.

Later guard contract:

- Rewrite meter color logic in plain JavaScript.
- Then remove global jQuery if no other usage appears.

Acceptance:

- Meter colors match previous output.
- No `$ is not defined` errors.
- jQuery is absent from normal pages after build.

## Base ACES UI Guards

Scripts that need null guards before broad refactor:

- `aces.js`
- `aces-focusify.js`
- `aces-iconify.js`
- `aces-palettify.js`
- `aces-footer-bubble.js`
- `aces-draggable-code-block.js`

Reason:

- Some scripts assume target elements exist.
- Null guards are low-risk and reduce unrelated breakage.
- These guards can be implemented before or alongside feature gating.
