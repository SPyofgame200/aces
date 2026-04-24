# mkdocs-charts-plugin

Sources:

- https://timvink.github.io/mkdocs-charts-plugin/

## What It Does

`mkdocs-charts-plugin` renders charts from Vega-Lite specifications in Markdown.
It uses a PyMdown SuperFences custom fence named `vegalite` and browser-side
Vega, Vega-Lite, and Vega-Embed JavaScript.

The documented setup needs:

- `charts` in `plugins`
- Vega JavaScript assets in `extra_javascript`
- a `pymdownx.superfences` custom fence for `vegalite`

## Current CP4CPP Config

Plugin:

```yaml
- charts
```

JavaScript:

```yaml
extra_javascript:
  - https://cdn.jsdelivr.net/npm/vega@5
  - https://cdn.jsdelivr.net/npm/vega-lite@5
  - https://cdn.jsdelivr.net/npm/vega-embed@6
```

SuperFences:

```yaml
- name: vegalite
  class: vegalite
  format: !!python/name:mkdocs_charts_plugin.fences.fence_vegalite
```

## Good Uses

- benchmark charts
- learning progress dashboards
- algorithm complexity comparisons
- frequency distributions for problem tags
- project health reports

## Risks

- requires heavy browser JavaScript
- current config loads chart assets from CDN
- offline builds need privacy/offline asset policy
- charts are easy to make but hard to maintain if data is copied manually
- interactive charts can distract from core explanations

## Decision

Keep as an optional visualization tool. Use it for benchmark or report pages,
not for every algorithm article. For durable charts, keep source data near the
page and document how it was produced.
