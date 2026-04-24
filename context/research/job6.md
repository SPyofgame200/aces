# Job 6 - Search, Tags, Navigation, And Large Page Governance

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep research ESACVN search, tags, navigation, testing pages, and large-page output before changing project behavior. Work only inside `context/research`. Inspect generated search index, sitemap, public HTML, source Markdown size, navigation config, tag metadata, Cloudflare headers, and MkDocs validation settings. Compare local evidence with primary MkDocs and Material for MkDocs docs. Define practical governance budgets that protect build stability, reader experience, search quality, public output hygiene, and future content growth without deleting educational or lab content during research.

## Planning Phase

Goal:

- Measure current search index size and indexed section count.
- Check whether testing pages are excluded from search, public nav, sitemap, deploy output, and generated HTML.
- Measure largest generated pages and source Markdown pages.
- Review tags coverage and tag taxonomy controls.
- Review navigation features and config conflicts.
- Define budgets and validation gates for later implementation.

Non-goals:

- Do not edit `yml/toc.yml`.
- Do not edit `yml/plugins_website.yml`.
- Do not edit `yml/validation.yml`.
- Do not edit `mkdocs.yml`.
- Do not edit source pages.
- Do not remove testing pages.
- Do not change search, tags, sitemap, or deployment behavior in this pass.

Main decision:

- ESACVN needs a content-governance policy before more feature optimization. The immediate risk is not the search index alone. The larger risk is that testing pages are excluded mostly from search but still remain public, navigable, indexed in the sitemap, and large in generated HTML.

## Research Phase

Local files and folders inspected:

- `mkdocs.yml`
- `yml/toc.yml`
- `yml/plugins_website.yml`
- `yml/plugins_navigation.yml`
- `yml/validation.yml`
- `docs/_headers`
- `py/cloudflare_config.py`
- `docs/tags.md`
- `docs/wiki/index.md`
- `docs/wiki/testing`
- `docs/wiki/lab`
- `site/search/search_index.json`
- `site/sitemap.xml`
- `site/wiki/testing`
- `site/wiki/lab`
- `site/tags/index.html`

Local commands used for evidence:

- `Get-Item -Path site\search\search_index.json`
- `Get-Content -Raw -Path site\search\search_index.json | ConvertFrom-Json`
- `Get-ChildItem -Path site -Recurse -File -Filter *.html`
- `Get-ChildItem -Path docs -Recurse -File -Filter *.md`
- `Get-ChildItem -Path site\assets\javascripts\lunr -Recurse -File`
- `rg -l '^tags:' docs --glob '*.md'`
- `rg -n 'search:\s*$|exclude:\s*true|boost:|tags:|hide:' docs --glob '*.md'`
- `Select-String -Path site\sitemap.xml -Pattern 'wiki/testing|wiki/lab|tags'`
- `Select-String -Path mkdocs.yml -Pattern 'navigation.prune|navigation.expand|exclude-search|wiki/testing|tags_hierarchy|tags_allowed|separator|lang|validation:'`
- `Select-String -Path docs\_headers -Pattern 'search|assets|cache|Cache-Control'`

Measured evidence:

- `site/search/search_index.json` is 163,388 bytes.
- The search index has 205 section documents.
- The search index has 55 unique page locations after removing anchors.
- The generated sitemap has 68 URLs.
- Current `exclude-search` config excludes `wiki/testing/*`.
- Search index still contains 2 entries for `wiki/testing/`, both from the testing index page.
- 14 generated testing pages exist under `site/wiki/testing`.
- Testing generated HTML totals 2,547,306 bytes.
- Total generated HTML totals 5,986,987 bytes across 68 HTML files.
- Testing HTML is about 42.5 percent of generated HTML bytes.
- `site/wiki/testing/big-long-text/index.html` is 1,293,773 bytes.
- `docs/wiki/testing/big-long-text.md` is 402,540 bytes.
- `site/wiki/testing/comparify/index.html` is 277,396 bytes.
- `site/wiki/testing/sliderify/index.html` is 277,307 bytes.
- `docs/wiki/testing/comparify.md` is 48,626 bytes.
- `docs/wiki/testing/sliderify.md` is 48,584 bytes.
- Feature Lab has 5 generated pages totaling 315,163 bytes.
- `site/tags/index.html` is 58,610 bytes.
- `docs/tags.md` is 99 bytes and contains `<!-- material/tags -->`.
- `docs/wiki/index.md` contains `<!-- material/tags { scope: true } -->`.
- 7 source Markdown files contain `tags:` metadata.
- 48 search-index entries have tag data because tagged pages contribute section entries.
- `yml/plugins_website.yml` enables Material tags with `tags_hierarchy`, `tags_hierarchy_separator`, `tags_allowed`, and `listings_toc`.
- `tags_allowed` currently has 11 allowed tags.
- `docs/_headers` sets `/search/search_index.json` to `Cache-Control: public, max-age=300`.
- The generated site includes 34 Lunr language or segmentation files totaling 906,715 bytes under `site/assets/javascripts/lunr`.
- `wordcut.js` is 677,463 bytes and is the largest Lunr-related copied asset.
- `mkdocs.yml` enables both `navigation.prune` and `navigation.expand`.
- Material documentation states navigation pruning is incompatible with navigation expansion.
- Generated HTML still shows pruned navigation classes, so pruning appears to be active, but the config remains internally conflicting.
- `yml/toc.yml` includes 14 Testing Prototype entries and a Test Navigation group with external Google links.
- `yml/validation.yml` sets `omitted_files: ignore`.

## Primary-Source Research

Sources are recorded in `context/research/job6/00_source_register.md`.

Facts used in this plan:

- MkDocs `nav` controls global navigation.
- MkDocs `exclude_docs` removes files from the built site.
- MkDocs `not_in_nav` marks built files as intentionally absent from nav.
- MkDocs validation can warn for omitted files, missing nav entries, unresolved links, and anchors.
- MkDocs search uses Lunr, and adding plugins requires explicitly enabling search.
- Material search scans generated HTML and builds a browser-side search index from pages and sections.
- Material search supports front matter `search.exclude: true`.
- Material search supports page `search.boost`.
- Material search supports `lang`, `separator`, and `pipeline`.
- Material search supports Vietnamese through Lunr language support, but extra languages add JavaScript payload.
- Material tags scans page `tags` metadata and creates inverted tag listings.
- Material `tags_allowed` can stop builds on unexpected tags.
- Material tag listings can be scoped.
- Material navigation pruning can reduce rendered HTML, but it is incompatible with navigation expansion.
- Material sidebars and table of contents can be hidden per page with `hide` front matter.
- `mkdocs-exclude-search` can exclude files or sections from the search index with wildcard rules, but it does not remove pages from public output by itself.

## Analysis Phase

Current repo behavior:

- Search is enabled and configured with a custom separator.
- Search language is effectively English.
- Testing content is mostly excluded from search, but the testing index page still appears in search.
- Testing content remains public through nav and sitemap.
- Testing generated HTML is the largest content class in the current build.
- Feature Lab content is smaller and tagged, so it is a better candidate for public experimental content than Testing Prototype.
- Tags are enabled and controlled with `tags_allowed`, but only 7 source Markdown files currently use tags.
- Navigation pruning is configured, but so is navigation expansion, which the Material docs mark as incompatible.
- MkDocs validation currently ignores omitted files, which can hide content drift once files are intentionally excluded from nav.

Highest risk:

- P1: `wiki/testing` is public output despite being a testing prototype area.
- P1: one testing page, `big-long-text`, contributes 1,293,773 bytes of generated HTML.
- P1: Testing Prototype pages are in nav and sitemap while mostly excluded from search, creating an inconsistent public contract.
- P1: `navigation.prune` and `navigation.expand` are configured together.
- P1: the Test Navigation group contains external Google placeholder links in public nav.
- P2: the search index includes `wiki/testing/` even though `wiki/testing/*` is excluded.
- P2: search language is English while important content is Vietnamese.
- P2: tag coverage is too small to serve as full site discovery yet.
- P2: validation ignores omitted files, reducing governance signal.

Most important interpretation:

- ESACVN needs separate public, lab, testing, and archive content policies. Search exclusion is not enough, because it only affects findability through search. It does not prevent nav bloat, sitemap exposure, generated HTML weight, or deploy weight.

## Proposed Governance Budgets

Search index budget:

- Target: keep `site/search/search_index.json` under 250 KB during the next content phase.
- Warning: 250 KB.
- Hard review: 500 KB.
- Rationale: current index is 163,388 bytes, so 250 KB leaves growth room without masking sudden bloat.

Search section budget:

- Target: keep search index section documents under 300.
- Warning: 300.
- Hard review: 600.
- Rationale: current count is 205 section documents.

Generated HTML page budget:

- Normal page warning: 150 KB.
- Normal page hard review: 250 KB.
- Testing or lab page warning: 300 KB.
- Testing or lab page hard review: 800 KB.
- Rationale: current normal educational pages around 200 KB exist, so the first phase should warn rather than block. `big-long-text` already exceeds 800 KB and needs special classification.

Generated HTML total budget:

- Warning: 7 MB.
- Hard review: 10 MB.
- Rationale: current generated HTML is 5,986,987 bytes, and testing pages already account for about 42.5 percent.

Testing page policy:

- Testing pages should be reachable only when intentionally public.
- Testing pages should be excluded from search, sitemap, and normal nav unless they demonstrate a feature users need to inspect.
- Large testing fixtures should move to lab, archive, generated sample data, or local-only docs before public release.

Feature Lab policy:

- Feature Lab can stay public if it presents curated prototypes with educational value.
- Feature Lab should keep tags and short page summaries.
- Feature Lab should not inherit raw Testing Prototype pages without cleanup.

Tag taxonomy budget:

- Keep `tags_allowed` strict.
- Add tags only after defining the public concept.
- Prefer tags for stable learning concepts, content type, and maintenance status.
- Avoid using tags as a replacement for navigation.

Navigation budget:

- Public nav should contain production learning paths and curated labs.
- Testing Prototype should move out of main public nav unless the page is actively useful.
- Placeholder external links should be removed or archived before production presentation.
- Choose either `navigation.prune` or `navigation.expand`; for performance, test keeping prune and removing expand later.

Validation budget:

- Keep link validation warnings active.
- Consider changing omitted-file validation from `ignore` to `warn` after `not_in_nav`, `exclude_docs`, or lab policy is explicit.
- Add a generated-output audit before deploy that reports large pages, public testing pages, and search-index size.

## Later Implementation Order

1. Add a read-only governance audit script that reports search index size, largest pages, testing pages in sitemap, and nav placeholders.
2. Add explicit front matter `search.exclude: true` to `docs/wiki/testing/index.md` or update the `exclude-search` rule to catch it.
3. Decide whether Testing Prototype remains public, moves to lab, becomes excluded docs, or becomes local-only drafts.
4. Remove or archive Test Navigation placeholder Google links.
5. Test `navigation.prune` without `navigation.expand` and compare generated HTML byte totals.
6. Keep Feature Lab public only if each page has a stable purpose, tag, and short summary.
7. Expand tags slowly with `tags_allowed` as the contract.
8. Evaluate adding Vietnamese search support only after search quality tests and payload measurement.

## Validation Phase

Validation already done in this research job:

- Confirmed search index size, section count, and unique page count.
- Confirmed `wiki/testing/` still appears in search index.
- Confirmed generated sitemap includes Testing Prototype pages.
- Confirmed generated sitemap includes Feature Lab pages.
- Confirmed generated HTML size distribution.
- Confirmed source Markdown size distribution.
- Confirmed tags source usage and generated tags page size.
- Confirmed `navigation.prune` and `navigation.expand` coexist in generated config.
- Confirmed primary sources for MkDocs nav, validation, search, tags, and Material navigation pruning.

Validation required before implementation:

- Run `python run.py -check`.
- Re-measure `site/search/search_index.json`.
- Recount search index documents and unique pages.
- Recount generated HTML page sizes.
- Recount sitemap URLs under `wiki/testing`.
- Recount public nav links under Testing Prototype.
- Compare generated HTML totals before and after any nav feature change.
- Verify search still finds DP SOS, DP Bitmask, and tagged lab pages.
- Verify `tags.md` and scoped wiki tags still render.
- Verify public URLs for intentionally excluded testing pages return the chosen status.

## Edge Cases

- Search index entries are section-level, so one page can contribute many entries.
- Excluding a page from search does not remove it from sitemap, nav, deploy output, or direct access.
- `exclude_docs` removes files from the built site and can break links if applied before nav cleanup.
- `not_in_nav` reduces nav warning noise but does not remove built files.
- Testing pages can be useful for manual QA, so they need a replacement access path if removed from public nav.
- Material search language changes can improve query quality but add JavaScript payload.
- Tags can improve discovery, but uncontrolled tags become a second messy navigation system.
- Pruning can improve HTML size, but changing navigation behavior requires desktop and mobile checks.
- Current generated HTML shows prune classes even with expansion configured, so the config conflict should be tested rather than assumed.

## Anti-Premature-Optimization Rules

- Avoid removing testing content before deciding whether it is public, lab, archive, or local-only.
- Avoid disabling search because the current index is not the largest problem.
- Avoid adding many languages to search without measuring payload and result quality.
- Avoid expanding tags without `tags_allowed`.
- Avoid treating tags as the main navigation.
- Avoid changing `exclude_docs` before checking links, sitemap, nav, and direct URLs.
- Avoid optimizing page size by deleting educational examples that should instead become separate pages or downloadable assets.

## Output Fragments

- `context/research/job6/00_source_register.md`
- `context/research/job6/01_search_index_inventory.md`
- `context/research/job6/02_testing_pages_public_output.md`
- `context/research/job6/03_tags_and_discovery_governance.md`
- `context/research/job6/04_navigation_policy.md`
- `context/research/job6/05_large_page_budgets.md`
- `context/research/job6/06_validation_matrix.md`
- `context/research/job6/07_risk_rollback_next_jobs.md`

## Next Iteration

Job 7 should compare build-time diagram modes against runtime diagram modes for Mermaid, Markmap, Kroki, PlantUML, and static SVG output. It should decide which diagrams need runtime interactivity and which should become static generated assets.
