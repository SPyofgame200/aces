# Job 7 Source Register

Date: 2026-04-20

## Primary Sources

- Material for MkDocs diagrams reference: https://squidfunk.github.io/mkdocs-material/reference/diagrams/
- Mermaid usage and API guidance: https://mermaid.js.org/config/usage.html
- Markmap autoloader docs: https://markmap.js.org/docs/packages--markmap-autoloader
- MkDocs Markmap repository: https://github.com/markmap/mkdocs-markmap
- MkDocs Markmap PyPI page: https://pypi.org/project/mkdocs-markmap/
- Kroki documentation: https://docs.kroki.io/kroki/
- MkDocs Kroki plugin repository: https://github.com/AVATEAM-IT-SYSTEMHAUS/mkdocs-kroki-plugin
- PlantUML server docs: https://plantuml.com/server
- MkDocs Build PlantUML plugin PyPI page: https://pypi.org/project/mkdocs-build-plantuml-plugin/
- MkDocs Diagrams repository: https://github.com/zoni/mkdocs-diagrams
- Diagrams project docs: https://diagrams.mingrammer.com/
- MkDocs Charts plugin docs: https://timvink.github.io/mkdocs-charts-plugin/
- Vega Embed docs: https://vega.github.io/vega-embed/
- PyMdown SuperFences docs: https://facelessuser.github.io/pymdown-extensions/extensions/superfences/

## Local Evidence Commands

- `Get-Content -Path yml\plugins_visualization.yml`
- `Get-Content -Path yml\js.yml`
- `Select-String -Path yml\extension.yml -Pattern 'mermaid|vegalite|diagram|arithmatex|fence'`
- `rg -n -F "```mermaid" docs`
- `rg -n -F "```markmap" docs`
- `rg -n -F "```plantuml" docs`
- `rg -n -F "```kroki" docs`
- `rg -n -F "```vegalite" docs`
- `rg -n -F "```diagram" docs`
- `Get-ChildItem -Path docs -Recurse -Include *.puml,*.plantuml,*.mm.md,*.drawio,*.diagrams.py -File`
- `Get-ChildItem -Path docs\wiki -Recurse -Include *.svg -File`
- `Select-String` over generated HTML for `pre class="mermaid"`, `mkdocs-markmap`, `kroki.io`, Vega, D3, MathJax, and ACES visual scripts.

## Evidence Limits

- The generated `site` folder is an existing local build and can be stale.
- HTML is minified, so line-based evidence can be noisy.
- Marker counts can miss content produced by plugins or includes.
- Generated pages under `.tmp_check` were excluded from the main page count because Job 2 already treats nested generated output as a deploy risk.
- No build was run during this research pass.
