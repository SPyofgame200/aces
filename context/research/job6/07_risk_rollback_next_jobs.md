# Risks, Rollback, And Next Jobs

## Risk Register Additions

P1: Testing Prototype remains public

- Evidence: 14 testing pages are in generated output and sitemap.
- Impact: raw tests look like supported public documentation.
- First response: classify each testing page and move raw tests out of public nav.

P1: testing HTML dominates generated HTML

- Evidence: testing pages total 2,547,306 bytes out of 5,986,987 generated HTML bytes.
- Impact: deploy weight and public surface are driven by test fixtures.
- First response: treat large testing pages as lab, archive, or local-only.

P1: `big-long-text` is a stress fixture in public output

- Evidence: generated page is 1,293,773 bytes; source Markdown is 402,540 bytes.
- Impact: one fixture dominates generated HTML and reader exposure.
- First response: exclude, archive, or split after deciding its purpose.

P1: navigation feature conflict

- Evidence: `navigation.prune` and `navigation.expand` are both enabled.
- Impact: future maintainers cannot know the intended nav performance behavior.
- First response: test and choose one.

P1: placeholder external nav links

- Evidence: Test Navigation links point to Google.
- Impact: public trust and navigation quality.
- First response: remove, archive, or replace with real destinations.

P2: testing index page remains searchable

- Evidence: `wiki/testing/` has 2 entries in the search index.
- Impact: raw testing section remains discoverable through search.
- First response: explicitly exclude testing index page or add front matter.

P2: search language mismatch

- Evidence: search config uses English, while many important pages contain Vietnamese.
- Impact: search quality risk.
- First response: create query test set before changing search language.

P2: tag coverage is low

- Evidence: 7 source Markdown files use tags.
- Impact: tags are useful but not yet a full discovery system.
- First response: grow tags slowly with `tags_allowed`.

## Rollback Rules

For testing page exclusion:

- Keep source Markdown.
- Change only nav, search, sitemap, or build inclusion policy in one small step.
- Restore previous nav entry if maintainers lose needed access.

For `exclude_docs`:

- Start with one page.
- Run link validation.
- Verify direct URL behavior.
- Revert if public links break.

For search exclusion:

- Prefer front matter on a testing page or one explicit `exclude-search` rule.
- Rebuild and check search index.
- Revert if useful public pages disappear.

For navigation feature changes:

- Compare generated HTML size before and after.
- Compare desktop and mobile nav screenshots.
- Restore previous feature flags if navigation becomes worse.

For tag expansion:

- Add tags in small batches.
- Keep `tags_allowed`.
- Remove new tag if it duplicates nav or creates confusion.

## Next Job Queue

Job 7:

- Compare build-time diagram modes against runtime diagram modes for Mermaid, Markmap, Kroki, PlantUML, and static SVG output.
- Decide which diagram families need runtime interactivity.
- Decide which diagram families should become static generated assets.
- Include network, privacy, cache, build reliability, and reader experience.

Job 8:

- Audit runtime interaction handlers, animations, cursor effects, scroll effects, and accessibility-safe motion.
- Reuse Job 3 script-gating evidence, Job 5 CSS layer evidence, and Job 6 content-governance evidence.

Job 9:

- Audit Cloudflare cache, headers, redirects, preview-domain behavior, source maps, and Pages Functions.
- Reuse Job 4 deploy guard evidence and Job 6 search cache policy.

## Useful Later Commands

Measure search index:

```powershell
Get-Item -Path site\search\search_index.json | Select-Object FullName,Length,LastWriteTime
```

Count search documents:

```powershell
$j = Get-Content -Raw -Path site\search\search_index.json | ConvertFrom-Json
$j.docs.Count
```

Find testing entries in search:

```powershell
$j = Get-Content -Raw -Path site\search\search_index.json | ConvertFrom-Json
$j.docs | Where-Object { $_.location -like '*testing*' } | Select-Object location,title
```

Find large generated pages:

```powershell
Get-ChildItem -Path site -Recurse -File -Filter *.html | Where-Object { $_.FullName -notlike '*\.tmp_check\*' } | Sort-Object Length -Descending | Select-Object -First 25 FullName,Length
```

Find tagged source pages:

```powershell
rg -l '^tags:' docs --glob '*.md'
```

Find testing pages in sitemap:

```powershell
Select-String -Path site\sitemap.xml -Pattern 'wiki/testing'
```
