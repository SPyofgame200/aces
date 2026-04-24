# Risks, Rollback, And Next Jobs

## Risk Register Additions

P1: global stylesheet count is high

- Evidence: normal generated pages have 63 or 64 stylesheet links.
- Impact: render-blocking coordination, parser work, cache lookup, and page complexity.
- First response: consolidate and gate, then measure.

P1: custom admonition CSS is globally split

- Evidence: 35 custom admonition CSS files are configured globally.
- Impact: pages without custom admonitions still pay request count.
- First response: create one admonition bundle before per-page loading.

P1: rare feature CSS is global

- Evidence: several feature markers have 0 to 3 Markdown matches but their CSS is global.
- Impact: normal pages pay for testing and lab features.
- First response: group rare feature CSS behind feature or lab bundles.

P2: empty configured CSS

- Evidence: `aces-toc.css` and `aces-palettify.css` have 0 bytes and are configured.
- Impact: request noise and weak config hygiene.
- First response: remove from global config only after checking their intended future role.

P2: unconfigured or backup CSS is present in asset folders

- Evidence: `aces-splitify.css`, `direction-aware-backup.css`, and `scrollbar-backup.css` exist in source style assets but are outside `yml/css.yml`.
- Impact: deploy output can include files that are not part of the active style contract.
- First response: mark as lab, archive, or active feature before cleanup.

P2: selector risk is unmeasured

- Evidence: no current Selector Stats trace exists in this job.
- Impact: selector rewrites could waste time or break cascade.
- First response: measure before changing selectors.

## Rollback Rules

For CSS consolidation:

- Keep original files during the first implementation.
- Change only the `extra_css` list to point to the new bundle.
- Revert the `extra_css` list if validation fails.

For empty CSS cleanup:

- Remove entries from config first.
- Keep files in source until a later cleanup.
- Re-add entries if any visual regression appears.

For feature CSS gating:

- Gate one feature family at a time.
- Keep a fallback global feature bundle during the transition.
- Revert that feature family if direct navigation or internal navigation fails.

For `@layer`:

- Introduce layers only inside a branch with visual screenshots.
- Avoid mixing broad layer changes with request-count changes in the same first patch.
- Revert the layer wrapper if cascade behavior changes unexpectedly.

For `content-visibility`:

- Limit the first trial to one long testing page or one lab page.
- Remove the rule if anchor scrolling, layout height, find-in-page, print, or keyboard navigation regresses.

## Next Job Queue

Job 6:

- Define search index, tags, navigation, testing-page, and large-page governance budgets.
- Decide which testing pages belong in public nav, which belong in lab, and which should be excluded from search or deploy.
- Inspect `site/search/search_index.json`, `tags`, nav output, and large HTML pages.

Job 7:

- Compare build-time diagram modes against runtime diagram modes for Mermaid, Markmap, Kroki, PlantUML, and static SVG output.
- Decide which diagram classes should become static assets and which should remain interactive.

Job 8:

- Audit runtime interaction handlers, animations, cursor effects, scroll effects, and accessibility-safe motion.
- Use Job 3 JavaScript gating evidence and Job 5 CSS layer decisions together.

## Useful Later Commands

Count configured CSS:

```powershell
(Select-String -Path yml\css.yml -Pattern '^\s*-' | Measure-Object).Count
```

Count generated stylesheet links:

```powershell
$rows = Get-ChildItem -Path site -Recurse -File -Filter *.html | Where-Object { $_.FullName -notlike '*\.tmp_check\*' } | ForEach-Object { $text = Get-Content -Raw -Path $_.FullName; [pscustomobject]@{ Count = ([regex]::Matches($text, '<link[^>]+rel="stylesheet"')).Count; Path = $_.FullName } }
$rows | Group-Object Count | Sort-Object { [int]$_.Name }
```

Count source CSS bytes:

```powershell
Get-ChildItem -Path docs\assets\styles -File -Filter *.css | Measure-Object -Property Length -Sum
Get-ChildItem -Path docs\assets\admonitions -File -Filter *.css | Measure-Object -Property Length -Sum
```

Find empty CSS:

```powershell
Get-ChildItem -Path docs\assets -Recurse -File -Filter *.css | Where-Object { $_.Length -eq 0 }
```

Find feature markers:

```powershell
rg -l comparify docs --glob '*.md'
rg -l containify docs --glob '*.md'
rg -l splitify docs --glob '*.md'
rg -l sliderify docs --glob '*.md'
```
