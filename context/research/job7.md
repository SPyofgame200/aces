# Job 7 Diagram Chart And Visual Build Mode Baseline

Date: 2026-04-20
Workspace: ESACVN old CP4CPP project
Scope: research only

## Improved Prompt Applied

Research the ESACVN visualization stack with local evidence and primary sources. Compare runtime rendering, build-time rendering, and static asset publishing for Mermaid, Markmap, Kroki, PlantUML, Vega charts, Python Diagrams, and SVG files. Create a practical policy that improves performance and reliability while preserving useful educational visuals. Keep all output under `context/research`, avoid project config edits, record validation steps, and avoid immature optimization.

## Planning

Goal:

- Identify which visual tools are configured globally.
- Identify which visual tools are actually used in source content.
- Compare runtime cost against build-time and static output choices.
- Define an implementation order for later work.

Input files:

- `yml/plugins_visualization.yml`
- `yml/js.yml`
- `yml/extension.yml`
- `docs/assets/javascripts/aces-mermaid.js`
- `docs/assets/javascripts/aces-markmapify.js`
- `docs/wiki`
- `site`
- `context/research/job_context.md`

Output boundary:

- Create this report and fragments under `context/research/job7`.
- Update `context/research.md`.
- Update `context/research/job_context.md`.

Non-goals:

- No changes to `mkdocs.yml`, `yml`, `docs`, `site`, Python code, or deployment behavior.
- No removal of any visualization feature during this research pass.
- No claim that a feature is useless based only on low current usage.

## Research

Local configuration:

- `build_plantuml`, `charts`, `diagrams`, `glightbox`, `kroki`, `markmap`, and `termage` are enabled in `yml/plugins_visualization.yml`.
- `mermaid2`, `drawio-exporter`, and `mkdocs-video` are present as commented options.
- `yml/js.yml` globally loads Tablesort, D3, jQuery, MathJax, Vega, Vega-Lite, Vega Embed, Tippy, and many ACES scripts.
- `yml/extension.yml` registers custom fences for `mermaid`, `vegalite`, `diagram`, and `math`.

Local source usage:

- Mermaid appears in 2 Markdown files with 12 fences.
- Markmap appears in 3 Markdown files.
- PlantUML appears in 1 Markdown file.
- Kroki appears in 3 Markdown files.
- Vega-Lite appears in 0 Markdown files in the current scan.
- Diagram appears in 0 Markdown files in the current scan.
- No `.puml`, `.plantuml`, `.mm.md`, `.drawio`, or `.diagrams.py` source files were found under `docs`.

Generated output evidence:

- The existing `site` output contains 68 HTML files outside `.tmp_check`.
- `pre class="mermaid"` appears on 3 generated pages.
- `mkdocs-markmap` appears on 5 generated pages.
- `kroki.io` appears on 3 generated pages.
- Vega, Vega-Lite, Vega Embed, D3, and MathJax script URLs appear on all 68 generated HTML pages.
- `aces-mermaid.js` and `aces-markmapify.js` appear on most generated pages.
- The DP SOS source tree already contains 3 static SVG diagrams, with the largest at 127,941 bytes.

Primary source findings:

- Material for MkDocs documents native Mermaid integration through `pymdownx.superfences`; it initializes the runtime when a page includes a Mermaid code block and integrates with Material color and font behavior.
- Mermaid v10 recommends `mermaid.run` for complex integrations and shows `startOnLoad: false` as the way to prevent automatic rendering.
- MkDocs Markmap supports code fences and included `.mm.md` files, and its advanced settings can disable default asset URLs so project-owned JavaScript can be supplied.
- Markmap autoloader renders all matching `.markmap` elements after its script is loaded, or can be configured for manual rendering.
- Kroki supports many text diagram formats through an HTTP API and can be self-managed or used through the public service.
- The MkDocs Kroki plugin defaults to a Kroki server URL and can emit remote GET URLs or download rendered images with POST and cache behavior.
- `mkdocs-build-plantuml-plugin` generates PlantUML image files from a `docs/diagrams/src` style source tree and explicitly says inline fenced PlantUML is handled by a different tool.
- `mkdocs-diagrams` executes `.diagrams.py` files during build, which is powerful but creates a code execution risk with untrusted input.
- `mkdocs-charts-plugin` depends on Vega, Vega-Lite, and Vega Embed scripts and uses a `vegalite` custom fence.
- Vega Embed provides interactive charts and exposes a `finalize` method for cleanup when removing charts.

Sources are listed in `context/research/job7/00_source_register.md`.

## Analyze

The current stack mixes three different modes:

- Runtime rendering: Mermaid, Markmap, MathJax, Vega, and custom ACES scripts run in the browser.
- Build-time rendering: PlantUML, Kroki POST mode, Python Diagrams, Termage, and static SVG generation can produce local files before deployment.
- Static publishing: existing SVG files are copied and served as stable assets.

The largest current problem is loading scope, not the existence of diagram features. Vega, D3, MathJax, Mermaid support, and Markmap support are loaded far more broadly than current page usage needs. This creates a site-wide cost for features that are rare, experimental, or absent in source content.

The second problem is duplicate ownership. Markmap pages already receive plugin-generated script blocks and Markmap runtime behavior, while `yml/js.yml` also globally loads D3 and `aces-markmapify.js`. That creates duplicate network and lifecycle behavior on the exact pages where Markmap matters.

The third problem is remote runtime rendering. Kroki pages currently reference `https://kroki.io/...` images in generated HTML. This keeps the page dependent on a third-party service at view time, and it can expose encoded diagram source in the URL. The plugin supports POST mode where images are downloaded into the build output, which fits production publishing better.

The fourth problem is mismatched PlantUML intent. `mkdocs-build-plantuml-plugin` is enabled, but no `docs/diagrams/src` source files were found. The plugin primary docs say it is for generated image files, not inline fenced `plantuml` code. The single inline PlantUML fence in a testing page should be handled by another tool or moved into a build-time source tree.

The fifth problem is future-feature drag. The charts plugin is enabled and Vega scripts are global, but current source has no `vegalite` fences. Keeping this stack ready is useful for future visual reports, but making every page pay for it today has no current local evidence.

## Refine

Recommended policy:

- Use static SVG for stable algorithm diagrams that are part of core lessons.
- Use Mermaid for source-readable diagrams when editability matters, but load it only on pages with Mermaid blocks or render stable diagrams to SVG later.
- Use Markmap only as an interactive page-local feature. Pick either plugin ownership or custom ACES ownership, not both.
- Use Kroki and PlantUML as build-time asset generators for production. Avoid public runtime diagram URLs in public pages.
- Use Vega charts only after a real chart page exists, and gate the required scripts by page need.
- Keep Python Diagrams disabled or unused unless a trusted build-only architecture diagram workflow becomes real.
- Keep testing pages as Feature Lab, local-only, archive, or removed from public output through a separate governance pass.

Later implementation order:

1. Add a generated-output audit that counts visual markers and remote visual URLs.
2. Remove or gate global Vega scripts after proving no current `vegalite` pages depend on them.
3. Replace early network loading in `aces-mermaid.js` and `aces-markmapify.js` with detector-first loading.
4. Resolve Markmap duplication by choosing plugin assets or ACES custom assets.
5. Move Kroki to downloaded build assets or keep it in a lab-only path.
6. Validate PlantUML intent by creating a small `docs/diagrams/src` fixture or disabling the plugin until needed.
7. Keep stable DP diagrams as static SVG, then optimize SVGs in a measured asset job.
8. Add visual regression screenshots before and after any runtime loader change.

Next iteration should audit runtime interaction handlers, animations, cursor effects, scroll effects, and motion accessibility.
