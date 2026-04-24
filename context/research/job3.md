# Job 3 - JavaScript Feature Gating Implementation Plan

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep analyze the ESACVN JavaScript runtime and design a concrete implementation plan for feature gating. Use local generated HTML, source Markdown, config files, and custom scripts as evidence. Verify library APIs and browser primitives from primary sources. Produce file-by-file migration steps, selector contracts, failure handling, validation gates, edge cases, rollback paths, and next jobs. Keep all output inside `context/research` and avoid changing runtime behavior.

## Planning Phase

Goal:

- Convert the job2 recommendation into a practical later patch plan.
- Define exactly which files would change during implementation.
- Define page markers that decide whether a feature should initialize.
- Define a shared loader contract so remote scripts load once.
- Define a validation plan that proves normal pages stop paying for rare features.

Non-goals:

- Do not edit `yml/js.yml`.
- Do not edit `docs/assets/javascripts`.
- Do not edit generated `site`.
- Do not remove any feature during this research pass.

Main decision:

- The correct first implementation is a small shared feature loader plus detector-first feature modules. It should replace global remote visualization dependencies step by step, not in one broad rewrite.

## Research Phase

Local evidence came from:

- `context/research/job_context.md`
- `context/research/job2.md`
- `yml/js.yml`
- `yml/css.yml`
- `yml/extension.yml`
- custom scripts under `docs/assets/javascripts`
- generated HTML under `site`

Generated non-temporary HTML feature counts:

- Mermaid markers: 3 pages.
- Markmap markers: 5 pages.
- MathJax arithmatex markers: 18 pages.
- Vega-Lite markers: 0 pages.
- Comparify markers: 3 pages.
- Containify markers: 3 pages.
- Sliderify markers: 0 pages.
- Splitify markers: 1 page.

Home page script evidence:

- `site/index.html` includes 32 external scripts.
- Those include Tablesort, D3, MathJax, Vega, Vega-Lite, Vega-Embed, jQuery, Mermaid custom loader, Markmap custom loader, comparify, sliderify, containify, and table sorter even when the home page does not need those features.

## Primary-Source Research

Sources are recorded in `context/research/job3/00_source_register.md`.

Important facts used in this plan:

- Material for MkDocs recommends `document$.subscribe(...)` for custom JavaScript that must run when pages are loaded or swapped by instant navigation.
- Mermaid supports `mermaid.initialize({ startOnLoad: false })` and controlled rendering with `mermaid.run(...)`.
- Markmap autoloader supports manual mode and `markmap.autoLoader.renderAll()`.
- MathJax dynamic content should use `MathJax.typesetPromise(...)`, and removed dynamic math should be cleared before DOM removal.
- Vega-Embed returns a result object with `finalize`, useful for later cleanup.
- Tablesort is initialized with `new Tablesort(table)` and supports explicit data attributes for sort behavior.
- `HTMLScriptElement.async` means a classic external script fetches in parallel and executes when ready.
- `HTMLScriptElement.defer` means a classic external script executes after parsing and before DOMContentLoaded.
- `removeEventListener` needs matching listener identity and options, while AbortSignal can also remove listeners.
- ResizeObserver is a proper primitive for reacting to element size changes instead of document-wide mousemove height updates.

## Analysis Phase

Current ESACVN runtime has two different problems:

- Global network cost: rare libraries load everywhere.
- Global execution risk: scripts assume elements and globals exist everywhere.

The network cost is visible in `yml/js.yml` and generated HTML. The execution risk is visible in custom scripts:

- `aces.js` assumes `tippy`, `.md-header`, `.md-feedback`, and `.md-content__inner` exist.
- `aces-focusify.js` assumes `.focusify-wrapper` exists.
- `aces-iconify.js` assumes the logo image exists.
- `aces-mermaid.js` loads Mermaid before detecting Mermaid blocks.
- `aces-markmapify.js` loads Markmap libraries before detecting Markmap blocks.
- `aces-comparify.js` assumes valid tabbed content.
- `aces-containify.js` replaces native details.
- `aces-table-sorter.js` assumes `Tablesort` exists and sorts every unclassed article table.

The safest later patch is therefore staged:

1. Add a tiny loader and lifecycle shell.
2. Convert one feature at a time.
3. Validate normal pages after each feature.
4. Keep old scripts available until their replacement passes.

## Proposed Architecture

```mermaid
flowchart TD
    Page[Material page lifecycle] --> Root[aces-runtime root]
    Root --> Scan[scan generated page markers]
    Scan --> Base[base UI guards]
    Scan --> Math{arithmatex?}
    Scan --> Mermaid{mermaid?}
    Scan --> Markmap{markmap?}
    Scan --> Vega{vegalite?}
    Scan --> Tables{sortable tables?}
    Scan --> Widgets{custom widget markers?}
    Math -->|yes| LoadMathJax[load MathJax once]
    Mermaid -->|yes| LoadMermaid[load Mermaid once]
    Markmap -->|yes| LoadMarkmap[load Markmap once]
    Vega -->|yes| LoadVega[load Vega stack once]
    Tables -->|yes| LoadTablesort[load Tablesort once]
    Widgets --> InitWidgets[guarded local init]
    Math -->|no| Skip[skip unused feature]
    Mermaid -->|no| Skip
    Markmap -->|no| Skip
    Vega -->|no| Skip
    Tables -->|no| Skip
```

Loader contract:

- `runWhenReady(init)` binds to `document$` when present and falls back to DOMContentLoaded.
- `loadScriptOnce(url, options)` returns one promise per URL.
- `loadScriptOnce` rejects on error and records the failed URL.
- `loadFeatureCssOnce(href)` is optional and should come after CSS job analysis.
- Feature init functions accept a root node and never scan the full document unless no root is provided.
- Feature init functions mark initialized nodes with `data-aces-init`.
- Feature init functions must leave readable fallback content when a library fails.

## File-By-File Later Patch Plan

Add later:

- `docs/assets/javascripts/aces-runtime.js`
- `docs/assets/javascripts/aces-feature-mermaid.js`
- `docs/assets/javascripts/aces-feature-markmap.js`
- `docs/assets/javascripts/aces-feature-mathjax.js`
- `docs/assets/javascripts/aces-feature-vega.js`
- `docs/assets/javascripts/aces-feature-tablesort.js`
- `docs/assets/javascripts/aces-feature-widgets.js`

Change later:

- `yml/js.yml`: remove global remote dependency entries after their feature modules load them on demand.
- `yml/js.yml`: include `aces-runtime.js` before feature modules.
- `docs/assets/javascripts/aces-mermaid.js`: replace or retire after `aces-feature-mermaid.js` passes.
- `docs/assets/javascripts/aces-markmapify.js`: replace or retire after `aces-feature-markmap.js` passes.
- `docs/assets/javascripts/mathjax.js`: merge config into `aces-feature-mathjax.js` or make it config-only.
- `docs/assets/javascripts/aces-table-sorter.js`: convert to explicit sortable marker or replace.
- `docs/assets/javascripts/aces-comparify.js`: add structure guards and scoped listeners.
- `docs/assets/javascripts/aces-containify.js`: stop replacing native details until a redesign is done.
- `docs/assets/javascripts/progress-bar.js`: rewrite in plain JavaScript before removing jQuery.

Keep until a separate job:

- CSS split and feature CSS loading.
- Cursorify motion policy.
- Deploy guard.
- Source map policy.

## Feature Selector Contract

Mermaid:

- Detect `pre.mermaid`.
- Detect `.mermaid` only when it is a `pre` or known generated diagram source.
- Avoid re-rendering nodes with `data-processed` or `data-aces-init`.

Markmap:

- Detect `.mkdocs-markmap`.
- Detect `markmap-data`.
- Detect `.markmap`.
- Treat plugin-generated Markmap output as already partly handled by plugin assets.

MathJax:

- Detect `.arithmatex`.
- Detect `script[type^="math/"]` only if generated output adds it later.
- Typeset only the page root when possible.

Vega:

- Detect `.vegalite`.
- Detect `script[type="application/vnd.vegalite"]`.
- Keep disabled now because generated count is 0.

Tablesort:

- Prefer `[data-aces-sortable]`.
- Transitional fallback may use `article table:not([class])`, but this should be opt-in after content review.

Comparify:

- Detect `details.comparify`.
- Require `.tabbed-content` and `.tabbed-labels`.
- Require at least two tabbed blocks and two labels.

Containify:

- Detect `details.containify`.
- Do not replace the details element in the first gating patch.
- Use a later design pass for CSS-first behavior.

Sliderify:

- Detect `details.sliderify`.
- Keep disabled unless authored content exists.

Splitify:

- Detect `details.splitify`.
- Resolve naming before enabling.

## Ranked Implementation Sequence

P0:

1. Add `aces-runtime.js` with lifecycle and loader helpers.
2. Convert Mermaid to detector-first loading.
3. Convert Markmap to detector-first loading.
4. Convert MathJax to detector-first loading.
5. Remove global Vega stack until a page needs it.

P1:

6. Convert Tablesort to opt-in loading.
7. Harden Comparify.
8. Quarantine Sliderify and resolve Splitify naming.
9. Redesign Containify around native details.
10. Rewrite progress bar without jQuery.

P2:

11. Move feature CSS out of global CSS after job5.
12. Add content-visibility trials after CSS and layout baselines.
13. Audit cursor, parallax, footer bubbles, and drag handlers in job8.

## Validation Phase

Validation already done in this research job:

- Confirmed `context/research` is the active research path.
- Confirmed job3 is the next queue item.
- Confirmed global scripts in `yml/js.yml`.
- Confirmed global styles in `yml/css.yml`.
- Confirmed generated feature page counts.
- Confirmed `site/index.html` ships the full feature stack.
- Verified primary docs for Material `document$`, Mermaid, Markmap, MathJax, Vega-Embed, Tablesort, script loading, listener cleanup, and ResizeObserver.

Validation required before implementation:

- Run `python run.py -check`.
- Build the site.
- Compare script URLs on home, one Mermaid page, one Markmap page, one math page, one comparify page, and one normal DP page.
- Verify home no longer requests Mermaid, Markmap, MathJax, Vega, Tablesort, jQuery, or feature widgets that are absent.
- Verify Mermaid renders on `site/wiki/testing/mermaid/index.html`.
- Verify Markmap renders on DP SOS and testing Markmap pages.
- Verify math renders on arithmatex pages.
- Verify no console errors appear when Vega markers are absent.
- Verify blocked remote libraries do not break unrelated features.
- Verify Material page lifecycle does not double-initialize features.

## Edge Cases

- Current Material instant navigation appears disabled, but future code should still use `document$`.
- Plugin-generated Markmap can already inject Markmap script tags on Markmap pages, so custom Markmap loading must avoid duplicate libraries.
- `mkdocs-charts-plugin.js` is generated globally even with zero Vega-Lite pages, so Vega gating may require plugin configuration research later.
- `aces.js` and `aces-focusify.js` need null guards before feature splitting because they can fail on pages lacking target nodes.
- Removing jQuery before rewriting `progress-bar.js` will break meter coloring.
- Lazy rendering a diagram inside closed details needs first-open initialization, not only viewport detection.
- If Mermaid output uses fonts, rendering too early can cause label sizing issues.

## Output Fragments

- context/research/job3/00_source_register.md
- context/research/job3/01_runtime_surface_inventory.md
- context/research/job3/02_loader_contract.md
- context/research/job3/03_feature_gating_matrix.md
- context/research/job3/04_custom_widget_hardening.md
- context/research/job3/05_config_migration_sequence.md
- context/research/job3/06_validation_and_browser_audit.md
- context/research/job3/07_risk_rollback_next_jobs.md

## Next Iteration

Job 4 should isolate why `site/.tmp_check` exists, define the deploy guard implementation, and design the safe cleanup flow. This should stay context-only unless the user asks to implement.
