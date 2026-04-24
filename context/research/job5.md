# Job 5 - CSS Critical Path And Layer Strategy

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep research the ESACVN CSS performance surface before changing project behavior. Work only inside `context/research`. Inspect configured stylesheets, source CSS files, generated HTML, generated assets, and feature usage markers. Compare the local evidence with primary CSS performance sources. Classify CSS into base, shared vendor, feature, admonition, lab, archive, and page-specific layers. Produce a later implementation plan with validation gates, edge cases, rollback rules, and anti-premature-optimization guidance.

## Planning Phase

Goal:

- Inventory the current CSS files that ESACVN configures globally.
- Measure how many stylesheet links normal generated pages receive.
- Identify empty, duplicate, backup, rare-feature, lab-only, and globally loaded CSS.
- Define a practical CSS loading and grouping strategy for later implementation.
- Keep the work as research only.

Non-goals:

- Do not edit `yml/css.yml`.
- Do not edit `mkdocs.yml`.
- Do not edit generated `site` files.
- Do not remove or merge CSS in this pass.
- Do not tune selectors before browser measurement proves selector matching cost.

Main decision:

- The next implementation should reduce stylesheet request count and global feature loading before doing selector micro-optimization. ESACVN currently pays a broad render-blocking cost because every normal generated page receives nearly the full custom CSS surface.

## Research Phase

Local files and folders inspected:

- `yml/css.yml`
- `docs/assets/styles`
- `docs/assets/admonitions`
- `site/index.html`
- `site/assets`
- `docs/wiki`
- `context/research/job_context.md`

Local commands used for evidence:

- `Get-Content -Path yml\css.yml`
- `Select-String -Path yml\css.yml -Pattern '^\s*-'`
- `Get-ChildItem -Path docs\assets\styles -File -Filter *.css | Measure-Object -Property Length -Sum`
- `Get-ChildItem -Path docs\assets\admonitions -File -Filter *.css | Measure-Object -Property Length -Sum`
- `Get-ChildItem -Path site\assets -Recurse -File -Filter *.css | Measure-Object -Property Length -Sum`
- `Get-ChildItem -Path site -Recurse -File -Filter *.html`
- `rg -l comparify docs --glob '*.md'`
- `rg -l containify docs --glob '*.md'`
- `rg -l splitify docs --glob '*.md'`
- `rg -l sliderify docs --glob '*.md'`
- `rg -l markmapify docs --glob '*.md'`
- `rg -l aces-lab docs --glob '*.md'`
- `rg -l direction-aware docs --glob '*.md'`
- `rg -l neoteroi docs --glob '*.md'`

Measured evidence:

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
- `docs/assets/styles/neoteroi.css` is the largest custom stylesheet at 59,076 bytes.
- `docs/assets/styles/aces-comparify.css` is 12,348 bytes.
- `docs/assets/styles/aces-splitify.css` is 11,009 bytes.
- `docs/assets/styles/direction-aware.css` is 9,502 bytes.
- `docs/assets/styles/aces-sliderify.css` is 6,586 bytes.
- `docs/assets/admonitions/tyrpese.css` is the largest admonition stylesheet at 4,744 bytes, but no `!!! tyrpese` source marker was found.

Feature marker evidence:

- `comparify` appears in 3 Markdown files.
- `containify` appears in 2 Markdown files.
- `splitify` appears in 1 Markdown file.
- `sliderify` appears in 0 Markdown files.
- `markmapify` appears in 0 Markdown files by literal marker search.
- `aces-lab` appears in 3 Markdown files.
- `direction-aware` appears in 0 Markdown files by literal marker search.
- `neoteroi` appears in 1 Markdown file.
- `admonition` appears in 2 Markdown files by generic marker search.
- Most custom admonition names found in this pass appear in 1 Markdown file each.

## Primary-Source Research

Sources are recorded in `context/research/job5/00_source_register.md`.

Facts used in this plan:

- CSS loaded in the document head is normally render-blocking.
- Media attributes can make some CSS non-blocking for initial rendering when the media query does not match.
- Browsers still download non-blocking CSS resources, so media scoping changes render timing more than total transfer by itself.
- The critical path includes render-blocking CSS in the head.
- Unused CSS still has network, parse, memory, and rule matching cost.
- Browser selector tuning should be based on actual recalculate-style measurements.
- Chrome DevTools Selector Stats can identify selectors with high elapsed time, high match attempts, low match counts, and high slow-path non-matches.
- `@layer` is useful for cascade control and later consolidation, but it does not reduce bytes or request count by itself.
- `content-visibility` can defer offscreen rendering work, but it needs page-level layout, scroll, find-in-page, and accessibility validation.
- Material for MkDocs supports additional CSS through `extra_css`, and theme overrides can alter the `styles` block when a more advanced loading policy is justified.

## Analysis Phase

Current repo behavior:

- `yml/css.yml` makes all plugin, ACES, and admonition CSS global.
- Normal generated pages receive either 63 or 64 stylesheet links.
- The home page receives the full custom style set even though several feature markers are absent from the page.
- The 35 custom admonition stylesheets are separate global stylesheet requests.
- Several feature stylesheets are global despite low current source usage.
- Empty CSS files are still linked and can still cost a request.
- Backup CSS files are present in source and can still be copied or deployed if asset copy rules include the whole folder.

Highest risk:

- P1: all normal pages pay for a large global CSS surface.
- P1: 35 separate admonition stylesheets create many render-blocking requests for rare block types.
- P1: rare feature CSS is global, especially `neoteroi.css`, `direction-aware.css`, `aces-comparify.css`, `aces-containify.css`, `aces-markmapify.css`, `aces-sliderify.css`, and `aces-lab.css`.
- P2: empty configured CSS files create low-value requests.
- P2: backup CSS files inflate copied assets and make later audits noisier.
- P2: selector complexity is unknown because no browser selector trace has been captured yet.

Most important interpretation:

- ESACVN has a request-count and loading-scope problem before it has a proven selector-complexity problem. The first implementation pass should group and gate CSS by actual page need.

## Proposed Layer Contract

Base layer:

- Material core stylesheets.
- Palette stylesheet.
- Font stylesheet or self-hosted font policy.
- `aces.css`.
- `aces-fonts.css`.
- `aces-iconify.css` if icon styling remains global.
- `aces-scrollbar.css` if global scrollbar identity is intentional.
- `aces-permalink.css` if heading link affordance is global.

Shared vendor layer:

- `_markdown_exec_pyodide.css`.
- `_markdown_exec_ansi.css`.
- `_mkdocstrings.css`.
- `glightbox.min.css`.
- `tippy.css` only when tooltip pages become broad enough.
- `neoteroi.css` only if Neoteroi components become normal content instead of testing content.

Feature layer:

- `aces-comparify.css`.
- `aces-containify.css`.
- `aces-markmapify.css`.
- `aces-sliderify.css`.
- `aces-splitify.css`.
- `direction-aware.css`.
- Feature CSS should load only when the page contains the matching feature marker or when a known page group needs it.

Admonition layer:

- Custom admonition styles should be consolidated into one generated or maintained bundle before trying per-page loading.
- A single `aces-admonitions.css` candidate would reduce request count while preserving all current block types.
- Later per-page admonition loading should wait until the build has reliable source scanning and generated HTML validation.

Lab layer:

- `aces-lab.css`.
- Sliderify or splitify experiments.
- Direction-aware demos.
- Neoteroi testing pages.
- Lab CSS should remain available, but it should avoid normal pages when possible.

Archive layer:

- Backup CSS files.
- Empty configured CSS files.
- Old visual experiments with no current source marker.
- Archive items should stay in source control only if they have a reason and a destination note.

Page-specific layer:

- Rare page families can load a page bundle through a later theme override or generated page metadata.
- Page-specific CSS should be used only after simple bundle consolidation removes the biggest request-count cost.

## Later Implementation Order

1. Remove empty global CSS entries only after confirming no generated page depends on them.
2. Move backup CSS out of copied asset paths or document them as source-only archives.
3. Consolidate 35 custom admonition CSS files into one `aces-admonitions.css` bundle.
4. Split lab CSS from normal page CSS.
5. Pair CSS feature loading with the detector-first JavaScript loader planned in Job 3.
6. Decide whether `neoteroi.css` is production content or testing content.
7. Add a CSS inventory check that fails on empty configured CSS and flags unconfigured CSS in copied folders.
8. Run browser Coverage and Selector Stats before editing selector structure.

## Validation Phase

Validation already done in this research job:

- Confirmed `yml/css.yml` has 56 configured CSS entries.
- Confirmed source custom CSS file count and byte totals.
- Confirmed generated CSS file count and byte totals.
- Confirmed generated page stylesheet-link distribution.
- Confirmed no current generated HTML page has 0 stylesheet links.
- Confirmed empty configured CSS files.
- Confirmed rare feature marker counts.
- Confirmed primary sources for render-blocking CSS, selector measurement, `@layer`, `content-visibility`, and Material custom CSS.

Validation required before implementation:

- Run `python run.py -check`.
- Recount generated page stylesheet links after any CSS config change.
- Verify the home page loses expected stylesheet links and keeps its layout.
- Verify testing pages that use custom admonitions still render each admonition type.
- Verify comparify, containify, splitify, markmap, neoteroi, and lab pages still render their UI.
- Use Chrome DevTools Coverage on the home page, a DP page, a testing page, and a lab page.
- Use Chrome DevTools Selector Stats only when a page shows slow Recalculate Style events.
- Run mobile and desktop visual checks for layout shifts after any `content-visibility` trial.
- Verify generated `site/assets` has no unexpected backup CSS in the deploy output.

## Edge Cases

- Some feature strings can be generated by extensions, so literal Markdown search can undercount usage.
- Some CSS is needed for theme overrides or plugin output even when the source Markdown has no marker.
- MkDocs and Material produce generated stylesheets that should be treated as framework output, not custom cleanup targets.
- Per-page CSS loading can break instant navigation if the theme lifecycle is not handled correctly.
- Consolidating CSS can change cascade order unless ordering and specificity are preserved.
- `@layer` can change cascade behavior if layered CSS competes with unlayered CSS.
- `content-visibility` can affect anchor scrolling, find-in-page, and observed layout height if intrinsic size is wrong.
- Empty CSS requests may be cached, but they still add configuration and request noise.

## Anti-Premature-Optimization Rules

- Avoid deleting educational UI features just because they are rare.
- Avoid selector rewrites before measuring Recalculate Style cost.
- Avoid critical-CSS inlining until request consolidation and feature gating have been tried.
- Avoid per-page CSS generation until the source scanner and generated HTML validation are stable.
- Avoid applying `content-visibility` globally.
- Avoid converting custom CSS into a new build pipeline unless the simpler bundle plan is insufficient.

## Output Fragments

- `context/research/job5/00_source_register.md`
- `context/research/job5/01_css_surface_inventory.md`
- `context/research/job5/02_render_blocking_surface.md`
- `context/research/job5/03_layer_taxonomy.md`
- `context/research/job5/04_feature_css_usage.md`
- `context/research/job5/05_admonition_strategy.md`
- `context/research/job5/06_validation_matrix.md`
- `context/research/job5/07_risk_rollback_next_jobs.md`

## Next Iteration

Job 6 should define search-index, testing-page, tags, navigation, and large-page governance budgets. It should decide which content belongs in public output, which content belongs in lab output, and which content should be excluded from search or deploy.
