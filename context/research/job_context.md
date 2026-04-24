# Performance Job Context

Created: 2026-04-20
Project root: E:/Project/es.ac.vn
Project identity: old CP4CPP archive site hosted at old.cp4cpp.com
Legacy workspace name: ESACVN
Scope: research and planning only unless the user explicitly asks for implementation

## Reusable Prompt

Use this prompt when continuing performance work:

Deep analyze the old CP4CPP archive MkDocs site for performance issues. Work only inside context/research unless implementation is explicitly requested. Read context/research/job_context.md first, then pick the next unfinished job from the queue in this file and `context/research/job_backlog.md`. Create context/research/job{id}.md and context/research/job{id}/ fragments. Each job must include planning, repo evidence, primary-source research, analysis, risk ranking, suggested improvements, validation gates, edge cases, and anti-premature-optimization rules. Update context/research/job_context.md with accumulated findings, decisions, metrics, and the next job queue.

Expanded continuation prompt:

Use `context/research/job_backlog.md` as the growth backlog. After each job, add follow-up work when the evidence reveals unresolved risk. Each completed job should create sharper work than it consumes: one deeper evidence job, one validation job, one integration job, and one implementation-readiness job when useful. The goal is useful accumulated progress, not shallow completion.

## Operating Rules

- Stay in research mode unless implementation is explicitly requested.
- Treat generated mkdocs.yml as derived from yml source files.
- Prefer evidence from this repo before generic advice.
- Use primary or authoritative sources for technical claims.
- Separate build-time performance, runtime performance, deploy weight, cache policy, and reader experience.
- Rank risks before proposing changes.
- Avoid optimizations that remove learning value, plugin capability, or future maintainability without measurement.
- Validate every recommendation with a concrete command, file check, generated HTML check, or browser audit plan.
- Keep all performance job artifacts under context/research.
- Read context/research/job_backlog.md before choosing a future job.
- Expand the backlog when a completed job reveals unresolved risk.
- Prefer accumulated and incremental jobs over one-shot reports.
- Avoid filler work that has no metric, decision, validation path, or implementation value.

## Current Repo Performance Baseline

Measured on 2026-04-20 from the existing generated site directory.

- Non temporary generated site payload: 236 files, 11,457,315 bytes.
- Generated site also contains site/.tmp_check: 230 files, 11,491,838 bytes.
- If site/.tmp_check is deployed, it roughly doubles upload size and exposes duplicate build output.
- Largest generated page: site/wiki/testing/big-long-text/index.html at 1,293,773 bytes.
- Search index: site/search/search_index.json at 163,388 bytes.
- Largest shipped JavaScript map: site/assets/javascripts/bundle.79ae519e.min.js.map at 1,026,989 bytes.
- Main Material JavaScript bundle: site/assets/javascripts/bundle.79ae519e.min.js at 114,308 bytes.
- Largest shipped local dependency: site/assets/javascripts/lunr/wordcut.js at 677,463 bytes.
- Largest content download: site/home/download/ACES.zip at 949,595 bytes.
- Largest local font: site/assets/fonts/Virgil.ttf at 151,008 bytes.
- Local jQuery is 96,383 bytes and current repo evidence shows only docs/assets/javascripts/progress-bar.js uses it.
- extra_javascript includes many global scripts on every page.
- extra_css includes many global stylesheets on every page.
- Some included files are empty: docs/assets/javascripts/scrollbar.js, docs/assets/styles/aces-toc.css, docs/assets/styles/aces-palettify.css.
- Current Cloudflare headers cache /assets, /css, /js for one year with immutable.
- Current search excludes wiki/testing/* through mkdocs-exclude-search.

## Current Source Research Register

- MkDocs configuration: https://www.mkdocs.org/user-guide/configuration/
- Material search plugin: https://squidfunk.github.io/mkdocs-material/plugins/search/
- Material offline plugin: https://squidfunk.github.io/mkdocs-material/plugins/offline/
- Material optimize plugin: https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- Material privacy plugin: https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- Material optimized site guide: https://squidfunk.github.io/mkdocs-material/setup/building-an-optimized-site/
- Material offline guide: https://squidfunk.github.io/mkdocs-material/setup/building-for-offline-usage/
- web.dev lazy loading: https://web.dev/articles/lazy-loading
- web.dev too much lazy loading: https://web.dev/articles/lcp-lazy-loading
- web.dev optimize long tasks: https://web.dev/articles/optimize-long-tasks
- MDN requestAnimationFrame: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- MDN details element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
- MDN content-visibility: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility
- MDN contain-intrinsic-size: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-size
- MDN render-blocking glossary: https://developer.mozilla.org/en-US/docs/Glossary/Render_blocking
- MDN rel preload: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload
- MDN @layer: https://developer.mozilla.org/en-US/docs/Web/CSS/%40layer
- MDN cascade layers: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers
- MDN CSS containment guide: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Using
- MDN IntersectionObserver API: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- MDN HTMLScriptElement async: https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement/async
- MDN HTMLScriptElement defer: https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement/defer
- MDN removeEventListener: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener
- MDN ResizeObserver: https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver
- Material customization and document lifecycle: https://squidfunk.github.io/mkdocs-material/customization/
- Material data tables and Tablesort example: https://squidfunk.github.io/mkdocs-material/reference/data-tables/
- Material navigation: https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- Material tags plugin: https://squidfunk.github.io/mkdocs-material/plugins/tags/
- Mermaid usage docs: https://mermaid.js.org/config/usage.html
- Mermaid startOnLoad schema: https://mermaid.js.org/config/schema-docs/config-properties-startonload.html
- Material diagrams reference: https://squidfunk.github.io/mkdocs-material/reference/diagrams/
- Markmap autoloader docs: https://markmap.js.org/docs/packages--markmap-autoloader
- MkDocs Markmap repository: https://github.com/markmap/mkdocs-markmap
- MkDocs Markmap PyPI: https://pypi.org/project/mkdocs-markmap/
- MathJax dynamic content docs: https://docs.mathjax.org/en/latest/advanced/typeset.html
- Vega-Embed docs: https://vega.github.io/vega-embed/
- Vega-Embed result interface: https://vega.github.io/vega-embed/interfaces/Result.html
- MkDocs Charts plugin docs: https://timvink.github.io/mkdocs-charts-plugin/
- Kroki docs: https://docs.kroki.io/kroki/
- MkDocs Kroki plugin repository: https://github.com/AVATEAM-IT-SYSTEMHAUS/mkdocs-kroki-plugin
- PlantUML server docs: https://plantuml.com/server
- MkDocs Build PlantUML plugin PyPI: https://pypi.org/project/mkdocs-build-plantuml-plugin/
- MkDocs Diagrams repository: https://github.com/zoni/mkdocs-diagrams
- Diagrams project docs: https://diagrams.mingrammer.com/
- PyMdown SuperFences docs: https://facelessuser.github.io/pymdown-extensions/extensions/superfences/
- Tablesort official docs: https://tristen.ca/tablesort/
- web.dev render-blocking CSS: https://web.dev/critical-rendering-path-render-blocking-css/
- web.dev critical path guide: https://web.dev/learn/performance/understanding-the-critical-path
- Chrome DevTools Selector Stats: https://developer.chrome.com/docs/devtools/performance/selector-stats
- Chrome CSS selector costs insight: https://developer.chrome.com/docs/performance/insights/slow-css-selector
- Cloudflare Pages headers: https://developers.cloudflare.com/pages/configuration/headers/
- Cloudflare Pages redirects: https://developers.cloudflare.com/pages/configuration/redirects/
- Cloudflare Pages direct upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Cloudflare Wrangler Pages commands: https://developers.cloudflare.com/workers/wrangler/commands/pages/
- Cloudflare Pages wrangler configuration: https://developers.cloudflare.com/pages/functions/wrangler-configuration/
- Cloudflare Pages middleware: https://developers.cloudflare.com/pages/functions/middleware/
- mkdocs-minify-plugin PyPI: https://pypi.org/project/mkdocs-minify-plugin/
- mkdocs-exclude-search PyPI: https://pypi.org/project/mkdocs-exclude-search/

## Job 2 Visualization And Collapsible Baseline

Measured on 2026-04-20 from local source scans and existing generated output.

- Mermaid source usage appears in `docs/wiki/testing/mermaid.md` and `docs/wiki/dp/dp_sos/main_figure.md`.
- Markmap source usage appears in `docs/wiki/dp/dp_sos/bruteforce_iterative.md`, `docs/wiki/dp/dp_sos/bruteforce_recursive_diagram.md`, and `docs/wiki/testing/neoteroi.md`.
- Containify source usage appears in `docs/wiki/dp/dp_sos/bruteforce_recursive.md` and `docs/wiki/dp/dp_sos/bruteforce_iterative.md`.
- Comparify source usage appears in testing pages: `docs/wiki/testing/comparify.md`, `docs/wiki/testing/spyofgame.md`, and `docs/wiki/testing/neoteroi.md`.
- Current scan found no `sliderify` source marker, but `docs/wiki/testing/sliderify.md`, `aces-sliderify.js`, and `aces-sliderify.css` exist. The testing file begins with splitify content, so the naming should be checked before implementation.
- Splitify source usage appears heavily in `docs/wiki/testing/sliderify.md`, and splitify assets exist, but current global config includes sliderify assets rather than splitify assets.
- Current scan found no `vegalite` or `diagram` fence, while Vega and diagram support remain configured.
- `aces-mermaid.js` and `aces-markmapify.js` load remote libraries before checking for page markers.
- `aces-containify.js` replaces native details with divs.
- `aces-comparify.js` assumes a specific tabbed structure and attaches repeated document-level handlers.
- `aces-sliderify.js` injects hardcoded demo slides and remote Cloudinary images.
- `aces-table-sorter.js` sorts all unclassed article tables if Tablesort is present.

## Job 3 Script Gating Baseline

Measured on 2026-04-20 from generated HTML under `site`, excluding `site/.tmp_check`.

- Mermaid markers appear on 3 generated pages.
- Markmap markers appear on 5 generated pages.
- MathJax arithmatex markers appear on 18 generated pages.
- Vega-Lite markers appear on 0 generated pages.
- Comparify markers appear on 3 generated pages.
- Containify markers appear on 3 generated pages.
- Sliderify markers appear on 0 generated pages.
- Splitify markers appear on 1 generated page.
- `site/index.html` includes 32 external scripts, including rare visualization libraries and custom feature scripts that the home page does not need.
- Material `document$` should be the lifecycle hook for future compatibility, even if instant navigation is currently disabled.
- The first implementation candidate is a shared `aces-runtime.js` loader plus detector-first feature modules.

## Job 4 Deploy Hygiene Baseline

Measured on 2026-04-20 from local generated output and build scripts.

- `site/.tmp_check` exists and contains 230 files totaling 11,491,838 bytes.
- `site/.tmp_check` was created and last written on 2026-04-17.
- `site/.tmp_check` has a full generated-site shape, including `assets`, `css`, `js`, `search`, `tags`, `wiki`, `index.html`, `sitemap.xml`, and `versions.txt`.
- `site/.tmp_check` does not contain current top-level `_headers` or `_redirects`.
- `.cache/tmp/mkdocs_u3x8znk9` exists and contains 232 files totaling 11,485,215 bytes.
- `.cache/tmp/mkdocs_u3x8znk9` was created and last written on 2026-04-20.
- `.cache/tmp/mkdocs_u3x8znk9` contains a full generated site and includes `_headers` and `_redirects`.
- `run.py` sets `TEMP`, `TMP`, and `TMPDIR` to `.cache/tmp`.
- `py/mkdocs_runner.py` patches `tempfile.mkdtemp` so temp output goes through the configured temp root unless a caller passes a directory.
- `py/cloudflare_config.py` writes `_headers`, `_redirects`, and `wrangler.toml`.
- `wrangler.toml` sets `pages_build_output_dir = "./site"`.
- `.github/workflows/ci.yml` runs `python run.py -check` and does not deploy.
- Current targeted search found no checked script reference to `.tmp_check`.
- Current targeted search found no Wrangler Pages deploy command in `.github`, `py`, `run.py`, or `wrangler.toml`.
- Best current inference: `site/.tmp_check` is stale, manually produced, or from earlier tooling, but it remains a deploy risk because it is inside `site`.

## Job 5 CSS Critical Path Baseline

Measured on 2026-04-20 from local source scans and existing generated output.

- `yml/css.yml` configures 56 `extra_css` entries.
- The generated home page has 64 stylesheet links.
- Across 68 generated HTML pages, 56 pages have 64 stylesheet links and 12 pages have 63 stylesheet links.
- No generated HTML page in the current scan had 0 stylesheet links.
- Generated CSS under `site/assets` contains 65 CSS files totaling 388,146 bytes.
- Source custom CSS under `docs/assets/styles` contains 24 CSS files totaling 136,460 bytes.
- Source custom admonition CSS under `docs/assets/admonitions` contains 35 CSS files totaling 69,837 bytes.
- Custom source CSS plus admonition CSS totals 59 CSS files and 206,297 bytes.
- `docs/assets/styles/aces-toc.css` is empty but globally configured.
- `docs/assets/styles/aces-palettify.css` is empty but globally configured.
- `docs/assets/styles/aces-splitify.css` exists but is not listed in `yml/css.yml`.
- `docs/assets/styles/direction-aware-backup.css` and `docs/assets/styles/scrollbar-backup.css` exist as backup files outside `yml/css.yml`.
- `neoteroi.css` is the largest custom stylesheet at 59,076 bytes.
- Local marker search found `comparify` in 3 Markdown files, `containify` in 2, `splitify` in 1, `sliderify` in 0, `direction-aware` in 0, and `neoteroi` in 1.
- Many custom admonition types appear in one Markdown file each, while `tyrpese` had no `!!! tyrpese` source marker in the current scan.
- Best current inference: ESACVN has a request-count and loading-scope problem before it has a proven selector-complexity problem.

## Job 6 Search Tags Navigation And Large Page Baseline

Measured on 2026-04-20 from local source scans and existing generated output.

- `site/search/search_index.json` is 163,388 bytes.
- The search index contains 205 section documents.
- The search index contains 55 unique page locations after removing anchors.
- The generated sitemap contains 68 URLs.
- Current `exclude-search` config excludes `wiki/testing/*`.
- Search index still contains 2 entries for `wiki/testing/`.
- Generated output contains 14 testing pages under `site/wiki/testing`.
- Testing generated HTML totals 2,547,306 bytes.
- Total generated HTML totals 5,986,987 bytes across 68 HTML files.
- Testing HTML is about 42.5 percent of generated HTML bytes.
- `site/wiki/testing/big-long-text/index.html` is 1,293,773 bytes.
- `docs/wiki/testing/big-long-text.md` is 402,540 bytes.
- `site/wiki/testing/comparify/index.html` is 277,396 bytes.
- `site/wiki/testing/sliderify/index.html` is 277,307 bytes.
- Feature Lab has 5 generated pages totaling 315,163 bytes.
- `site/tags/index.html` is 58,610 bytes.
- 7 source Markdown files contain `tags:` metadata.
- 48 search-index entries have tag data because tagged pages contribute section entries.
- The generated site includes 34 Lunr language or segmentation files totaling 906,715 bytes under `site/assets/javascripts/lunr`.
- `wordcut.js` is 677,463 bytes and is the largest Lunr-related copied asset.
- `mkdocs.yml` enables both `navigation.prune` and `navigation.expand`, while Material docs mark them incompatible.
- `yml/toc.yml` includes 14 Testing Prototype entries and placeholder Test Navigation links to Google.
- `yml/validation.yml` sets `omitted_files: ignore`.
- Best current inference: search index size is not yet the main risk; public testing output and large-page governance are the bigger issues.

## Job 7 Diagram Chart And Visual Build Mode Baseline

Measured on 2026-04-20 from local source scans, existing generated output, and primary documentation.

- `yml/plugins_visualization.yml` enables `build_plantuml`, `charts`, `diagrams`, `glightbox`, `kroki`, `markmap`, and `termage`.
- `yml/js.yml` globally loads D3, MathJax, Vega, Vega-Lite, Vega Embed, `aces-mermaid.js`, and `aces-markmapify.js`.
- `yml/extension.yml` registers custom fences for `mermaid`, `vegalite`, `diagram`, and `math`.
- Mermaid appears in 2 Markdown files with 12 fences.
- Markmap appears in 3 Markdown files.
- PlantUML appears in 1 Markdown file.
- Kroki appears in 3 Markdown files.
- Vega-Lite appears in 0 Markdown files in the current scan.
- Diagram appears in 0 Markdown files in the current scan.
- No `.puml`, `.plantuml`, `.mm.md`, `.drawio`, or `.diagrams.py` source files were found under `docs`.
- Existing generated output outside `.tmp_check` contains 68 HTML files.
- Generated Mermaid markers appear on 3 pages.
- Generated Markmap markers appear on 5 pages.
- Generated Kroki remote URLs appear on 3 pages.
- Vega, D3, and MathJax script URLs appear on all 68 generated pages.
- Markmap pages include plugin-injected D3 and Markmap scripts, then later include global D3 and `aces-markmapify.js`.
- Existing DP SOS static SVG diagrams are local and stable, with the largest observed file at 127,941 bytes.
- Best current inference: visual features are worth keeping, but runtime scope and duplicate ownership need correction before adding more visual tooling.

## Job 8 Runtime Interaction And Motion Policy Baseline

Measured on 2026-04-21 from local source scans, existing generated output, and primary documentation.

- `yml/js.yml` globally loads Tippy, progress bar, header chrome, parallax, cursorify, footer bubble, comparify, sliderify, and code-dragging scripts.
- Listener scan shows `aces-cursorify.js` at 20 listeners, 1 `requestAnimationFrame`, 1 timer, and 1 `MutationObserver`.
- Listener scan shows `aces-comparify.js` at 13 listeners, `aces-draggable-code-block.js` at 6, and `aces-footer-bubble.js` at 2 plus `window.onmousemove`.
- Generated output contains 68 HTML files.
- `cursorify-arrow`, `cursorify-focus`, `footer-bubble`, and `focusify-wrapper` appear on 67 generated pages each.
- `comparify-slider` appears on 1 generated page.
- `splitify` appears on 1 generated page.
- `aces-cursorify.js` instantiates pointer effects unconditionally, starts an endless animation loop, polls with `setInterval(..., 100)`, and adds a new `window` `keyup` listener on visibility restore.
- `aces-cursorify.js` binds `resize` to `document` instead of `window`, and its resize path passes missing pointer coordinates into `move()`.
- `aces-footer-bubble.js` overwrites `window.onmousemove` and emits a bubble for every mousemove while the footer is visible.
- `aces-focusify.js` and `aces-palettify.js` use Tippy with `followCursor`, `interactive`, `inertia`, and animated fill for small header controls.
- `aces-iconify.css` runs 4 infinite 1-second border animations around the logo.
- `aces-parallax.js` rewrites `.md-main` into a parallax wrapper on every page load.
- `aces-footer-bubble.css` contains a reduced-motion override, but the rest of the audited decorative motion stack does not show the same protection.
- Best current inference: ESACVN should keep educational interactions, but decorative motion must stop being universal baseline runtime.

## Risk Register

P0 means likely direct performance or deploy harm.
P1 means likely performance cost or reliability cost.
P2 means improvement candidate that needs measurement before action.

- P0: site/.tmp_check is inside generated site output and can be uploaded if deploy commands point at site.
- P0: no deploy guard currently blocks forbidden paths before a manual Wrangler Pages upload from `site`.
- P0: every page loads heavy visualization and interaction scripts even when pages contain no diagrams, charts, markmaps, MathJax, tables, sliders, or compare blocks.
- P0: aces-mermaid.js loads Mermaid from unpkg on every page before checking for Mermaid blocks.
- P0: aces-markmapify.js loads Markmap libraries from unpkg on every page before checking for Markmap blocks.
- P1: `site` is ignored by Git, so stale local artifacts can exist without appearing in review.
- P1: `.cache/tmp` can contain full generated site output; this is acceptable outside deploy output but needs routine cleanup policy.
- P1: jQuery is shipped globally for a tiny progress meter script.
- P1: source maps are present in site output and add more than 1.2 MB outside site/.tmp_check.
- P1: large testing pages dominate HTML weight and can still be deployed even when excluded from search.
- P1: remote CDN scripts remain in extra_javascript and can delay execution or fail under restricted networks.
- P1: analytics generated with an empty property still keeps analytics scaffolding in generated HTML.
- P1: custom cursor and markmap code attach many global or high-frequency event handlers.
- P1: aces-sliderify.js injects hardcoded remote demo images and should stay lab-only until rewritten.
- P1: splitify authored tests and sliderify configured assets appear mismatched.
- P1: aces-comparify.js can fail on malformed tabbed content and multiplies global event listeners.
- P1: aces-containify.js removes native details behavior from containify blocks.
- P1: aces-table-sorter.js treats every unclassed article table as sortable.
- P1: aces.js, aces-focusify.js, aces-iconify.js, and related UI scripts need null guards before broad script refactors.
- P1: plugin-generated Markmap assets and custom Markmap loading can duplicate D3 or Markmap libraries on the same page.
- P1: Vega stack currently loads globally even though generated Vega marker count is 0.
- P1: MathJax configuration must exist before dynamic MathJax loading.
- P1: every generated page loads Vega, Vega-Lite, and Vega Embed even though current source has no `vegalite` fences.
- P1: every generated page loads D3 even though Markmap appears on only a few pages.
- P1: `aces-mermaid.js` loads Mermaid from Unpkg before checking for Mermaid blocks.
- P1: `aces-markmapify.js` loads Markmap libraries from Unpkg before checking for Markmap blocks.
- P1: generated Kroki diagrams currently use public `https://kroki.io/...` image URLs on public pages.
- P1: `build_plantuml` is enabled, but the current source tree has no matching `docs/diagrams/src` style PlantUML source files.
- P1: inline `plantuml` fences do not match the documented purpose of `mkdocs-build-plantuml-plugin`.
- P1: `aces-cursorify.js` runs as near-global decorative runtime with an endless animation loop, timer polling, and repeated visibility-restored listener registration.
- P1: `aces-cursorify.js` uses `touchmove` without passive options even though the audited path does not cancel scrolling.
- P1: `aces-cursorify.js` binds `resize` to `document` and sends malformed data through its resize path.
- P1: footer bubble behavior reaches 67 pages, overwrites `window.onmousemove`, and creates unbounded DOM churn relative to pointer movement.
- P1: reduced-motion protection is partial; most audited decorative motion keeps running outside the footer effect.
- P1: small header controls use follow-cursor, interactive Tippy behavior that is heavier than their current UX need.
- P2: parallax DOM rewriting is global even though current evidence does not prove that every page benefits from it.
- P2: logo border animation is always on and should be justified as intentional chrome before it remains site-wide.
- P2: stable algorithm diagrams can often use static SVG output instead of runtime rendering engines.
- P2: Python Diagrams is powerful for trusted architecture diagrams but risky for untrusted content because it executes Python during build.
- P2: optimize plugin is present but configured with optimization disabled.
- P2: many CSS files are global and render-blocking; some are empty.
- P1: normal generated pages have 63 or 64 stylesheet links.
- P1: 35 custom admonition CSS files are globally linked even when most pages use no custom admonition type.
- P1: rare feature CSS is global, including Neoteroi, direction-aware, comparify, containify, Markmap, sliderify, and lab CSS.
- P2: `aces-toc.css` and `aces-palettify.css` are empty configured CSS files.
- P2: backup or unconfigured CSS files in copied asset folders make deploy output and audits noisier.
- P2: selector complexity remains unmeasured; use browser Selector Stats before selector rewrites.
- P1: raw Testing Prototype pages are public through generated HTML, sitemap, and nav.
- P1: testing pages account for about 42.5 percent of generated HTML bytes.
- P1: `wiki/testing/big-long-text` is a 1.29 MB generated HTML page and should be treated as a fixture, archive, or local-only page unless proven useful.
- P1: `navigation.prune` and `navigation.expand` are configured together despite Material documenting them as incompatible.
- P1: Test Navigation contains placeholder Google links in public nav.
- P2: `wiki/testing/` still appears in search index despite the testing wildcard exclusion.
- P2: search language is English while important site content is Vietnamese.
- P2: tag coverage is useful but low, with only 7 tagged source pages.
- P2: `validation.omitted_files` is ignored, which can hide nav/content governance drift.
- P2: images and SVGs need per-page LCP and CLS validation before aggressive optimization.
- P2: content-visibility may help long offscreen sections, but only after intrinsic-size and scroll-jump validation.

## 10 Iteration Roadmap

1. Current performance inventory and risk triage.
2. Build output hygiene, deploy weight, and Cloudflare upload guard.
3. JavaScript loading policy, dependency pruning, and feature gating.
4. CSS critical path, stylesheet consolidation, and unused style handling.
5. Image, SVG, GIF, font, and downloadable archive policy.
6. Search index, tags, nav, and content-size governance.
7. Diagram, chart, MathJax, Markmap, Kroki, PlantUML, and visual plugin build modes.
8. Runtime interaction handlers, animations, cursor effects, and accessibility-safe motion policy.
9. Cloudflare cache, headers, redirects, Pages Functions, source maps, and preview-domain behavior.
10. Final performance release plan with measurable budgets, acceptance gates, and implementation queue.

## Expanded Backlog Rule

The 10 iteration roadmap is the first pass, not the end of the track. Detailed follow-up jobs live in `context/research/job_backlog.md`.

- Jobs 1 to 10 establish baseline evidence and first release direction.
- Jobs 11 to 50 turn that evidence into repeatable audits, validation harnesses, policy decisions, and implementation-ready plans.
- Future jobs can be added when a completed job produces a real unresolved branch.
- A useful job must produce at least one of these: a metric, a decision, a validation gate, a risk ranking, or an implementation boundary.

## Accumulated Decisions

- Keep research artifacts under context/research.
- Do not change yml, docs, py, or deployed behavior during research-only jobs.
- Treat optimization as a measured release process.
- Prefer gating heavy features by page need over deleting features.
- Prefer keeping educational pages useful over chasing small byte savings.
- Prefer native details and summary semantics for collapsible content.
- Prefer detector-first loading for Mermaid, Markmap, MathJax, Vega, and Tablesort.
- Treat sliderify as a lab feature until it uses authored content and local assets.
- Treat comparify as useful but not production-ready until validation guards and event lifecycle cleanup exist.
- Treat content-visibility as a measured trial for long lower-page sections, not a blanket CSS rule.
- Use a shared script loader before removing global remote libraries.
- Use feature detection before network loading.
- Prefer `document$` for custom JavaScript lifecycle.
- Make table sorting opt-in rather than global for every plain article table.
- Remove the Vega stack from global loading before adding any future Vega feature pages.
- Treat `site` as sealed deploy output.
- Treat any nested generated-site folder under `site` as a fatal deploy guard failure.
- Keep validation and temporary builds under `.cache/tmp` or `.cache/check_site`, not under `site`.
- Keep deploy guard checking separate from cleanup.
- Make cleanup explicit, path-resolved, and dry-run by default.
- Treat CSS request count and loading scope as the first CSS performance target.
- Prefer bundling custom admonition CSS before trying per-page admonition loading.
- Prefer base, shared vendor, feature, admonition, lab, archive, and page-specific CSS groups.
- Treat `@layer` as a cascade maintainability tool, not a payload reduction tool.
- Use Chrome Coverage and Selector Stats before rewriting selectors.
- Keep `content-visibility` as a measured long-page trial, not a global rule.
- Treat search exclusion as separate from public-output exclusion.
- Classify every testing page as public, lab, testing, archive, or local-only before removing it.
- Keep `tags_allowed` strict and grow tags in small batches.
- Prefer public nav for stable learning content and curated labs, not raw tests.
- Resolve `navigation.prune` versus `navigation.expand` by measurement.
- Add content-governance budgets before allowing more large generated pages.
- Keep visual teaching tools, but gate expensive runtime libraries by page need.
- Prefer static SVG for stable core algorithm diagrams.
- Prefer Mermaid for source-readable diagrams when editability matters.
- Use one Mermaid integration path and validate Material instant navigation.
- Treat Markmap as interactive and page-local.
- Choose plugin-owned Markmap rendering or custom ACES Markmap rendering, not both.
- Prefer Kroki and PlantUML as build-time producers for public pages.
- Avoid public runtime diagram URLs for production pages.
- Remove or gate global Vega scripts until a real `vegalite` page exists.
- Treat Python Diagrams as trusted-build-only because it executes source files.
- Keep educational interactions available, but gate decorative motion by page need, pointer type, and reduced-motion state.
- Treat cursor trails, footer bubbles, animated logo chrome, and parallax as optional visual layers, not baseline runtime.
- Avoid `window.on...` assignments when owned listeners can compose cleanly.
- Prefer event-driven lifecycle over interval polling for runtime chrome.
- Prefer plain tooltips over follow-cursor tooltip behavior for simple header controls.
- Extend reduced-motion handling across the decorative runtime stack before keeping any infinite animation as default behavior.
- Prepare future runtime changes around Material `document$` lifecycle compatibility.
- Do not rely on `_headers` for Pages Functions responses.
- Keep production `pages.dev` canonical redirects separate from preview-alias policy.
- Prefer enabling production canonical redirects only after the custom domain is active.
- Separate public static source-map policy from Cloudflare Pages Functions source-map upload policy.
- Keep custom-domain validation paths clear of extra redirect or Worker interference until activation is complete.
- Ship performance work in waves: deploy safety, JS scope reduction, CSS scope reduction, content governance, runtime chrome cleanup, then delivery hardening.
- Judge release progress by representative-page budgets and acceptance gates, not Lighthouse score alone.
- Use separate budgets for normal pages and testing or lab pages.
- Treat public testing content, nested generated-site output, and accidental public source maps as release blockers until explicitly handled.
- Use PowerShell path enumeration as the canonical generated-output counting method.
- Treat broad substring scans as exploratory only when feature names also appear in asset URLs.
- Split content-page HTML counts from asset-side HTML counts.
- Revalidate historical blockers against the current workspace before carrying them forward as live findings.
- Use phased budgets: hold-line ceilings before implementation waves, stricter release targets after the relevant waves land.
- Treat search as a support-payload surface when no dedicated search HTML route exists.
- Keep exception handling for oversized fixtures and heavy reference pages separate from normal class budgets.

## Validation Pattern For Every Job

- Check the exact files the job references.
- Record commands used for evidence.
- Record primary sources used for external claims.
- Identify false-positive risks.
- Define implementation validation before suggesting code changes.
- Add next-job tasks to this context file.

## Next Job Queue

- job13: profile build-time cost across YAML joining, theme joining, plugin execution, Markdown extensions, minification, and Cloudflare config generation.
- job14: research a browser validation harness for screenshots, network request capture, console errors, and mobile layout checks.
- job15: define real-user performance metrics for old.cp4cpp.com, including LCP, CLS, INP, TTFB, cache hit expectation, and privacy limits.
- job16: design a shared detector-first runtime loader contract for ACES JavaScript features.
- job17: audit Material instant navigation lifecycle compatibility for all custom scripts and plugin-generated scripts.
- job18: audit event listener ownership, cleanup, duplicate listeners, passive listeners, throttling, and teardown rules.
- job19: audit motion safety for parallax, cursor effects, animated bubbles, hover effects, transitions, and reduced-motion handling.
- job20: audit keyboard, focus, pointer, touch, and screen-reader behavior for custom interactions.
- job21 to job62: continue from `context/research/job_backlog.md`.
