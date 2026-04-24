# Visualization Inventory

## Configured Plugins

Enabled in `yml/plugins_visualization.yml`:

- `build_plantuml`
- `charts`
- `diagrams`
- `glightbox`
- `kroki`
- `markmap`
- `termage`

Commented in `yml/plugins_visualization.yml`:

- `drawio-exporter`
- `mermaid2`
- `mkdocs-video`
- Material social card notes

## Configured JavaScript

Global visual or visual-adjacent scripts in `yml/js.yml`:

- Tablesort CDN
- D3 CDN
- MathJax CDN
- Vega CDN
- Vega-Lite CDN
- Vega Embed CDN
- Tippy local asset
- `aces-mermaid.js`
- `aces-sliderify.js`
- `aces-comparify.js`
- `aces-markmapify.js`
- `aces-containify.js`
- `aces-table-sorter.js`

## Configured Markdown Fences

`yml/extension.yml` registers these visual fences:

- `mermaid`
- `vegalite`
- `diagram`
- `math`

## Source Usage

- Mermaid: 12 fences across 2 Markdown files.
- Markmap: 3 Markdown files.
- PlantUML: 1 Markdown file.
- Kroki: 3 Markdown files.
- Vega-Lite: 0 Markdown files found.
- Diagram: 0 Markdown files found.

## Generated Output Usage

Existing generated output outside `.tmp_check`:

- 68 HTML files.
- Mermaid generated markers on 3 pages.
- Markmap generated markers on 5 pages.
- Kroki remote URLs on 3 pages.
- Vega stack on 68 pages.
- D3 global script on 68 pages.
- MathJax global script on 68 pages.

## Practical Reading

This inventory supports one main conclusion: ESACVN has enough visual infrastructure to teach well, but the current loading model charges every page for rare or experimental features. The next implementation phase should gate features by page need instead of removing visual teaching tools.
