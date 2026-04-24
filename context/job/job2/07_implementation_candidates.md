# Implementation Candidates

Status: completed as research

## Candidate A - Deploy Guard

Priority: P0

Files likely involved later:

- `run.py`
- a new validation script if the repo already has a checks folder
- Cloudflare deploy command documentation

Behavior:

- Fail when forbidden temporary folders exist under `site`.
- Report top large files.
- Keep cleanup explicit.

Why first:

- It is simple.
- It protects production deploys.
- It makes later performance measurements more reliable.

Validation:

- Create or detect `site/.tmp_check`.
- Confirm guard fails.
- Move temporary output outside `site`.
- Confirm guard passes.

## Candidate B - Shared Feature Loader

Priority: P0

Files likely involved later:

- `docs/assets/javascripts/aces-loader.js`
- `docs/assets/javascripts/aces-mermaid.js`
- `docs/assets/javascripts/aces-markmapify.js`
- `docs/assets/javascripts/aces-table-sorter.js`
- `yml/js.yml`

Behavior:

- Provide `loadScriptOnce`.
- Detect feature markers before loading remote libraries.
- Keep one promise per URL.
- Expose small feature initializers.

Why next:

- It reduces global page cost while preserving features.

Validation:

- Normal page loads no visualization libraries.
- Mermaid page renders Mermaid.
- Markmap page renders Markmap.
- Network failure does not break unrelated scripts.

## Candidate C - Mermaid Rewrite

Priority: P0

Behavior:

- Detect Mermaid markers first.
- Load Mermaid once.
- Use `mermaid.initialize({ startOnLoad: false })`.
- Use `mermaid.run` for matching nodes.
- Remove production console logging.

Validation:

- All Mermaid examples still render.
- Broken Mermaid produces a controlled warning or fallback.
- No Mermaid request appears on non-Mermaid pages.

## Candidate D - Markmap Rewrite

Priority: P0

Behavior:

- Detect Markmap markers first.
- Prefer Markmap plugin output where possible.
- If using autoloader, use manual render mode.
- Remove timer-based setup.
- Remove or reduce high-frequency event hooks.

Validation:

- DP SOS Markmap renders.
- Testing Markmap renders.
- No Markmap requests appear on non-Markmap pages.
- Console has no `this.querySelectorAll` or wrong-case event method failures.

## Candidate E - Containify Redesign

Priority: P1

Behavior options:

- Option 1: keep details and style `details.containify`.
- Option 2: replace containify with static metadata cards if disclosure is not needed.

Preferred option:

- Keep details until a content reason proves otherwise.

Validation:

- Keyboard open and close works.
- Existing DP metadata remains readable.
- Mobile touch works.
- JavaScript failure leaves content usable.

## Candidate F - Comparify Hardening

Priority: P1

Behavior:

- Validate structure before transform.
- Keep original details if validation fails.
- Use pointer events.
- Attach document listeners only during active drag.
- Use ResizeObserver or first-open recalculation.

Validation:

- All testing comparify examples avoid console errors.
- Nested tests do not double-transform.
- Mouse and touch drag work.
- Height stays stable.

## Candidate G - Sliderify Quarantine

Priority: P1

Behavior:

- Keep out of production global runtime.
- Require explicit authored content and local assets before enabling.
- Remove hardcoded external demo images from production path.

Validation:

- Testing page still has a documented lab fallback.
- Normal pages have no sliderify script work.
- No Cloudinary image requests occur in production pages.

## Candidate H - Splitify Naming Resolution

Priority: P1

Behavior:

- Decide whether the page named `sliderify.md` should become splitify.
- Decide whether splitify should replace sliderify, stay disabled, or remain lab-only.
- Avoid enabling splitify assets until structure and event behavior are reviewed.

Validation:

- Navigation label matches the authored feature.
- Configured JS and CSS match the authored feature.
- Testing page has no console errors.
- Normal pages have no splitify script work.

## Candidate I - Content Visibility Trial

Priority: P2

Behavior:

- Add a trial CSS class for long lower-page sections.
- Pair with `contain-intrinsic-size`.
- Use only where layout is predictable.

Validation:

- Measure before and after in browser.
- Confirm no scroll jumps.
- Confirm anchor navigation still works.
- Confirm accessibility tree remains acceptable.

## Suggested Professional Order

1. Deploy guard.
2. Feature loader.
3. Mermaid gating.
4. Markmap gating.
5. MathJax and Vega gating.
6. Tablesort explicit marker.
7. Containify redesign.
8. Comparify hardening.
9. Sliderify quarantine or rewrite.
10. Splitify naming resolution.
11. Content-visibility trial.
