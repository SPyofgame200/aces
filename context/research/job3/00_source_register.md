# Job 3 Source Register

Status: completed as research
Scope: script feature gating, lifecycle, loader contracts, and validation

## Local Sources

- `context/research/job_context.md`
- `context/research/job2.md`
- `yml/js.yml`
- `yml/css.yml`
- `yml/extension.yml`
- `docs/assets/javascripts/aces.js`
- `docs/assets/javascripts/aces-mermaid.js`
- `docs/assets/javascripts/aces-markmapify.js`
- `docs/assets/javascripts/mathjax.js`
- `docs/assets/javascripts/mermaid-loader.js`
- `docs/assets/javascripts/aces-table-sorter.js`
- `docs/assets/javascripts/aces-comparify.js`
- `docs/assets/javascripts/aces-splitify.js`
- `docs/assets/javascripts/aces-sliderify.js`
- `docs/assets/javascripts/aces-containify.js`
- generated HTML under `site`

## Primary Sources

- Material for MkDocs customization and `document$`: https://squidfunk.github.io/mkdocs-material/customization/
- Material for MkDocs data tables and Tablesort example: https://squidfunk.github.io/mkdocs-material/reference/data-tables/
- Mermaid usage and `mermaid.run`: https://mermaid.js.org/config/usage.html
- Mermaid `startOnLoad` schema: https://mermaid.js.org/config/schema-docs/config-properties-startonload.html
- Markmap autoloader: https://markmap.js.org/docs/packages--markmap-autoloader
- Markmap overview: https://markmap.js.org/docs/markmap
- MathJax dynamic content: https://docs.mathjax.org/en/latest/advanced/typeset.html
- Vega-Embed API: https://vega.github.io/vega-embed/
- Vega-Embed result interface: https://vega.github.io/vega-embed/interfaces/Result.html
- Tablesort official docs: https://tristen.ca/tablesort/
- MDN HTMLScriptElement async: https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement/async
- MDN HTMLScriptElement defer: https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement/defer
- MDN removeEventListener: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener
- MDN ResizeObserver: https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver
- MDN IntersectionObserver: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- MDN details element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details

## Source Takeaways

- Material `document$` is the right lifecycle hook because it works with full page loads and future instant navigation.
- Mermaid supports explicit rendering through `mermaid.run` after disabling automatic start.
- Markmap autoloader can be manually triggered.
- MathJax dynamic rendering should use promises, and removed math should be cleared when content is replaced.
- Vega-Embed has a cleanup function through the returned result.
- Tablesort is small and dependency-free, but should initialize only on tables intended to sort.
- Dynamic scripts need clear async or ordered loading behavior.
- Event listeners need an ownership strategy, either stored handlers or AbortController.
- ResizeObserver is a better fit than document-wide mousemove for size recalculation.

## Evidence Commands

- `Get-Content -Path yml\js.yml`
- `Get-Content -Path yml\css.yml`
- `Get-Content -Path yml\extension.yml`
- `Get-ChildItem -Path docs\assets\javascripts -File | Sort-Object Name`
- `Get-ChildItem -Path docs\assets\styles -File | Sort-Object Name`
- `rg -n "document\$|DOMContentLoaded|addEventListener|querySelector|querySelectorAll|loadScript|Tablesort|MathJax|vega|mermaid|markmap|sliderify|splitify|comparify|containify" docs\assets\javascripts yml docs --glob "*.js" --glob "*.yml" --glob "*.md"`
- Generated HTML feature counting script over `site`, excluding `site/.tmp_check`.

## Reliability Notes

- This plan uses current generated output. It should be re-run after any build pipeline change.
- `site/.tmp_check` duplicates generated output, so generated counts must exclude it unless the task is deploy hygiene.
- Versioned CDN URLs and plugin-generated assets can change over time. Implementation should pin or self-host dependencies when the project decides its offline and privacy policy.
