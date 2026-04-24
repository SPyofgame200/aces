# Visualization Loading Policy

Status: completed as research

## Current State

The site loads visualization libraries as global dependencies. This includes D3, MathJax, Vega, Vega-Lite, Vega-Embed, Mermaid through `aces-mermaid.js`, and Markmap through `aces-markmapify.js`.

This is convenient while experimenting, but the cost is paid by pages that have no diagrams or charts.

## Target Policy

Feature libraries should load only when a page contains matching generated HTML.

Feature detection should happen before network loading.

Rendering should happen after the library is available.

Failed loading should leave readable source content or an explicit fallback.

## Detection Targets

Mermaid:

- Detect `pre.mermaid`.
- Detect `diagram-div` only as a generated or already-rendered state.
- Later implementation should also inspect generated HTML after build.

Markmap:

- Detect `.mkdocs-markmap`.
- Detect `.markmap`.
- Detect `markmap-data`.
- Detect `details.markmap` only if the repo still emits that form.

MathJax:

- Detect `.arithmatex`.
- Detect math script nodes if later configuration emits them.
- Detect fenced math output from `pymdownx.arithmatex`.

Vega and Vega-Lite:

- Detect `.vegalite`.
- Detect `script[type="application/vnd.vegalite"]` if plugin output uses it.
- Detect chart containers produced by `mkdocs-charts-plugin` after a build sample exists.

Tablesort:

- Detect sortable tables only.
- Current script selects all `article table:not([class])`, which may be too broad.
- Later policy should require an explicit class or data attribute for sorting.

Comparify:

- Detect `details.comparify`.
- Initialize only when valid tabbed structure exists.
- Lazy initialization can happen on first open.

Sliderify:

- Detect `details.sliderify`.
- Treat as lab-only until it uses authored content.

## Suggested Loader Contract

A small shared loader can own all feature library loading.

Contract:

- `loadScriptOnce(url)` returns one promise per URL.
- It sets `async` or `defer` according to dependency order.
- It rejects on load failure.
- It records loaded state without polluting global behavior.
- Feature modules call the loader only after detecting their markers.

Pseudo-flow:

```mermaid
flowchart TD
    Start[DOMContentLoaded or document lifecycle event] --> Scan[Scan generated page markers]
    Scan --> HasMermaid{Mermaid markers?}
    Scan --> HasMarkmap{Markmap markers?}
    Scan --> HasMath{Math markers?}
    Scan --> HasVega{Chart markers?}
    HasMermaid -->|yes| LoadMermaid[load Mermaid once]
    HasMarkmap -->|yes| LoadMarkmap[load Markmap once]
    HasMath -->|yes| LoadMathJax[load MathJax once]
    HasVega -->|yes| LoadVega[load Vega stack once]
    HasMermaid -->|no| Skip[skip feature cost]
    HasMarkmap -->|no| Skip
    HasMath -->|no| Skip
    HasVega -->|no| Skip
    LoadMermaid --> RenderMermaid[render matching nodes]
    LoadMarkmap --> RenderMarkmap[render matching nodes]
    LoadMathJax --> TypesetMath[typeset matching nodes]
    LoadVega --> RenderCharts[embed charts]
```

## Library-Specific Notes

Mermaid:

- Use `mermaid.initialize({ startOnLoad: false })`.
- Use `mermaid.run()` with nodes or a query selector.
- Suppress or surface errors deliberately. Silent catches make broken diagrams hard to debug.

Markmap:

- Consider Markmap autoloader manual mode.
- Render only after matching Markmap nodes exist.
- Avoid custom high-frequency mouse handlers unless they solve a visible problem.

MathJax:

- Use `MathJax.typesetPromise()` when processing dynamic or deferred content.
- Avoid repeated parallel typesetting.
- If later content is removed under instant navigation, clear removed math items before removing DOM.

Vega:

- Load Vega, Vega-Lite, and Vega-Embed only for chart pages.
- Store the Vega-Embed result if charts can be removed later.
- Call `finalize` before removing embedded charts under future instant navigation or client-side page replacement.

Tablesort:

- Require an explicit sortable marker before sorting.
- Avoid sorting every plain article table because teaching tables may be structural rather than sortable data.

## Decision

Decision: enable later with a shared feature loader.

This is a high-value implementation candidate because it reduces work on normal pages without removing educational features.
