# Performance Job Context

Legacy note: This folder was copied to context/research on 2026-04-20. Future performance research should read context/research/job_context.md and write new jobs there. This file remains to preserve old references.

Created: 2026-04-20
Project root: E:/Project/es.ac.vn
Project identity: ESACVN, the old CP4CPP site hosted at old.cp4cpp.com
Scope: research and planning only unless the user explicitly asks for implementation

## Reusable Prompt

Use this prompt when continuing performance work:

Deep analyze the ESACVN MkDocs site for performance issues. Work only inside context/job unless implementation is explicitly requested. Read context/job/job_context.md first, then find the next missing job number from job1 to job10. Create context/job/job{id}.md and context/job/job{id}/ fragments. Each job must include planning, repo evidence, primary-source research, analysis, risk ranking, suggested improvements, validation gates, edge cases, and anti-premature-optimization rules. Update context/job/job_context.md with accumulated findings, decisions, metrics, and the next job queue.

## Operating Rules

- Stay in research mode unless implementation is explicitly requested.
- Treat generated mkdocs.yml as derived from yml source files.
- Prefer evidence from this repo before generic advice.
- Use primary or authoritative sources for technical claims.
- Separate build-time performance, runtime performance, deploy weight, cache policy, and reader experience.
- Rank risks before proposing changes.
- Avoid optimizations that remove learning value, plugin capability, or future maintainability without measurement.
- Validate every recommendation with a concrete command, file check, generated HTML check, or browser audit plan.
- Keep all performance job artifacts under context/job.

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
- MDN IntersectionObserver API: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- Mermaid usage docs: https://mermaid.js.org/config/usage.html
- Markmap autoloader docs: https://markmap.js.org/docs/packages--markmap-autoloader
- MathJax dynamic content docs: https://docs.mathjax.org/en/latest/advanced/typeset.html
- Vega-Embed docs: https://vega.github.io/vega-embed/
- Cloudflare Pages headers: https://developers.cloudflare.com/pages/configuration/headers/
- Cloudflare Pages redirects: https://developers.cloudflare.com/pages/configuration/redirects/
- Cloudflare Pages wrangler configuration: https://developers.cloudflare.com/pages/functions/wrangler-configuration/
- Cloudflare Pages middleware: https://developers.cloudflare.com/pages/functions/middleware/
- mkdocs-minify-plugin PyPI: https://pypi.org/project/mkdocs-minify-plugin/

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

## Risk Register

P0 means likely direct performance or deploy harm.
P1 means likely performance cost or reliability cost.
P2 means improvement candidate that needs measurement before action.

- P0: site/.tmp_check is inside generated site output and can be uploaded if deploy commands point at site.
- P0: every page loads heavy visualization and interaction scripts even when pages contain no diagrams, charts, markmaps, MathJax, tables, sliders, or compare blocks.
- P0: aces-mermaid.js loads Mermaid from unpkg on every page before checking for Mermaid blocks.
- P0: aces-markmapify.js loads Markmap libraries from unpkg on every page before checking for Markmap blocks.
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
- P2: optimize plugin is present but configured with optimization disabled.
- P2: many CSS files are global and render-blocking; some are empty.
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

## Accumulated Decisions

- Keep research artifacts under context/job.
- Do not change yml, docs, py, or deployed behavior during research-only jobs.
- Treat optimization as a measured release process.
- Prefer gating heavy features by page need over deleting features.
- Prefer keeping educational pages useful over chasing small byte savings.
- Prefer native details and summary semantics for collapsible content.
- Prefer detector-first loading for Mermaid, Markmap, MathJax, Vega, and Tablesort.
- Treat sliderify as a lab feature until it uses authored content and local assets.
- Treat comparify as useful but not production-ready until validation guards and event lifecycle cleanup exist.
- Treat content-visibility as a measured trial for long lower-page sections, not a blanket CSS rule.

## Validation Pattern For Every Job

- Check the exact files the job references.
- Record commands used for evidence.
- Record primary sources used for external claims.
- Identify false-positive risks.
- Define implementation validation before suggesting code changes.
- Add next-job tasks to this context file.

## Next Job Queue

- job3: create a concrete script-gating implementation plan for Mermaid, Markmap, MathJax, Vega, Tablesort, comparify, sliderify, and containify. Include selector contracts, fallback behavior, and browser validation.
- job4: isolate why site/.tmp_check exists, define the deploy guard implementation, and design a safe cleanup flow.
- job5: inventory CSS selectors and group render-blocking styles into base, feature, page, lab, and archive layers.
