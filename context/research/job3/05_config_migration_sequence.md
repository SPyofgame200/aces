# Config Migration Sequence

Status: completed as research

## Principle

Change the global script list only after a replacement path exists and has page-level validation.

Do not remove multiple heavy libraries in one patch unless the validation matrix is already automated.

## Phase 1 - Add Runtime Shell

Later changes:

- Add `assets/javascripts/aces-runtime.js`.
- Include it early in `yml/js.yml`.
- Do not remove old feature scripts yet.

Validation:

- `python run.py -check`.
- Build succeeds.
- `ACES.loadScriptOnce` exists in browser.
- No duplicate script tags when called twice manually.

## Phase 2 - Mermaid Gating

Later changes:

- Add `aces-feature-mermaid.js`.
- Remove or disable `aces-mermaid.js` only after the feature module works.
- Keep Mermaid URL pinned.

Validation:

- Home page has no Mermaid network request.
- Mermaid testing page renders all diagrams.
- DP SOS figure page renders.
- Broken Mermaid content does not blank the page.

## Phase 3 - Markmap Gating

Later changes:

- Add `aces-feature-markmap.js`.
- Decide whether to use plugin output, autoloader, or direct libs.
- Remove duplicate D3 and Markmap loading paths.

Validation:

- Markmap pages render.
- No duplicate D3 version loads on Markmap pages.
- Non-Markmap pages have no Markmap request.
- Existing plugin-generated Markmap pages still work.

## Phase 4 - MathJax Gating

Later changes:

- Move MathJax config before dynamic load.
- Add `aces-feature-mathjax.js`.
- Remove global MathJax CDN entry.

Validation:

- Pages with `.arithmatex` render.
- Home page has no MathJax request.
- Repeated lifecycle calls do not re-typeset endlessly.
- Typesetting promise failures are visible during validation.

## Phase 5 - Vega Removal And Future Gate

Later changes:

- Remove global Vega, Vega-Lite, and Vega-Embed entries.
- Keep `aces-feature-vega.js` or a documented future module plan.

Validation:

- Build has zero Vega pages now.
- Home page has no Vega requests.
- A temporary Vega fixture can be used later to test re-enabling.

## Phase 6 - Tablesort Opt-In

Later changes:

- Add an authoring convention for sortable tables.
- Replace all-table selector with explicit marker selector.
- Remove global Tablesort CDN entry after on-demand load works.

Validation:

- Unmarked teaching tables stay static.
- Marked tables sort.
- Tables with colspans or code-heavy cells are not sorted accidentally.

## Phase 7 - Widget Hardening

Later changes:

- Harden comparify.
- Decide splitify vs sliderify.
- Redesign containify.
- Rewrite progress meter.

Validation:

- Testing pages keep behavior.
- Normal pages run fewer handlers.
- JavaScript-disabled fallback stays readable.

## Rollout Style

Preferred:

- One feature per commit or patch.
- Browser check after every feature.
- Keep rollback simple by leaving old file available until the replacement passes.

Avoid:

- Removing all remote dependencies in one patch.
- Rewriting CSS and JS gating in the same patch.
- Changing generated content and runtime behavior in the same patch.
