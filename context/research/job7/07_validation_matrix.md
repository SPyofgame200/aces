# Validation Matrix

## Before Implementation

- Count source markers for Mermaid, Markmap, Kroki, PlantUML, Vega-Lite, and Diagram.
- Count generated pages with related markers.
- Count generated pages with each visual script URL.
- List remote image URLs that point to Kroki or PlantUML services.
- Confirm whether generated `site` is fresh before using it as final evidence.

## After Gating Mermaid

- Direct-load every Mermaid page.
- Navigate into every Mermaid page through Material instant navigation.
- Confirm diagrams render after navigation.
- Confirm pages without Mermaid avoid Mermaid network requests.
- Capture desktop and mobile screenshots.

## After Gating Markmap

- Direct-load every Markmap page.
- Navigate into every Markmap page through Material instant navigation.
- Confirm expand, pan, zoom, and reset behavior.
- Confirm pages without Markmap avoid D3 and Markmap requests.
- Confirm D3 is loaded once on Markmap pages.

## After Changing Kroki

- Build with network disabled if using cached local artifacts.
- Confirm no public page contains `https://kroki.io/` URLs unless intentionally lab-only.
- Confirm light and dark backgrounds remain readable.
- Confirm remote source text is not exposed in production URLs.

## After Changing PlantUML

- Build with the configured local or server renderer.
- Confirm generated images exist in the expected output folder.
- Confirm inline `plantuml` fences are handled by the intended tool or removed from public fixtures.
- Confirm builds fail clearly when required renderer dependencies are missing.

## After Changing Vega Charts

- Confirm real `vegalite` pages still render.
- Confirm chart views clean up during Material instant navigation if charts are removed or replaced.
- Confirm no Vega network request appears on pages without charts.

## Stop Conditions

- Any diagram page becomes blank.
- Any source diagram is exposed through a public third-party URL unexpectedly.
- Any build depends on a public service without a documented production reason.
- Any mobile screenshot makes core lesson diagrams unreadable.
