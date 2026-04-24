# Job 6 Validation Matrix

## Research Validation Completed

Search index size:

- Command: `Get-Item -Path site\search\search_index.json`
- Result: 163,388 bytes.

Search index section count:

- Command: parse `site/search/search_index.json` with `ConvertFrom-Json`.
- Result: 205 section documents.

Search index unique page count:

- Command: group `location` values after removing anchors.
- Result: 55 unique page locations.

Testing index leak:

- Command: filter search index locations matching `wiki/testing`.
- Result: 2 entries for `wiki/testing/`.

Generated HTML count:

- Command: `Get-ChildItem -Path site -Recurse -File -Filter *.html`
- Result: 68 pages excluding `site/.tmp_check`.

Generated HTML byte total:

- Command: `Measure-Object -Property Length -Sum`
- Result: 5,986,987 bytes.

Testing generated HTML:

- Command: `Get-ChildItem -Path site\wiki\testing -Recurse -File -Filter index.html`
- Result: 14 pages, 2,547,306 bytes.

Tags source usage:

- Command: `rg -l '^tags:' docs --glob '*.md'`
- Result: 7 Markdown files.

Tags output:

- Command: `Get-Item site\tags\index.html, docs\tags.md`
- Result: generated tags page 58,610 bytes; source tags page 99 bytes.

Sitemap exposure:

- Command: `Select-String -Path site\sitemap.xml -Pattern 'wiki/testing|wiki/lab|tags'`
- Result: testing pages, lab pages, and tags page all appear in sitemap.

Navigation config conflict:

- Command: search `mkdocs.yml` for `navigation.prune` and `navigation.expand`.
- Result: both are enabled.

## Required Validation Before Implementation

Build:

- Run `python run.py -check`.
- Confirm generated site updates without errors.
- Confirm `site/search/search_index.json` exists.
- Confirm `site/sitemap.xml` exists.

Search:

- Count search index bytes.
- Count search section documents.
- Count unique search page locations.
- Confirm `wiki/testing/` is absent if testing is meant to be excluded.
- Test queries for `DP SOS`, `bitmask`, `quy hoạch động`, `tổng tập con`, and `Tyrpese`.

Navigation:

- Count testing nav entries.
- Confirm placeholder external links are absent if removed.
- Compare home page HTML bytes before and after nav changes.
- Compare a wiki page HTML bytes before and after nav changes.
- Verify desktop and mobile navigation behavior.

Tags:

- Build should fail on unapproved tags.
- `tags.md` should render.
- `wiki/index.md` scoped tags should render.
- Tag links should point to public or lab pages.

Sitemap:

- Count sitemap URLs.
- Count `wiki/testing` sitemap URLs.
- Verify excluded pages follow the chosen public-output policy.

Large pages:

- Report generated HTML pages above warning and hard review thresholds.
- Report Markdown files above warning and hard review thresholds.
- Verify allowlist entries exist for intentional exceptions.

Cloudflare:

- Confirm `/search/search_index.json` cache header remains deliberate.
- If search index becomes large, test whether 300 seconds remains the right cache lifetime.

## False Positive Risks

- Generated HTML can be large because Material repeats nav, styles, scripts, and metadata on each page.
- Search index sections are not full pages, so section count can rise quickly on well-structured pages.
- Testing pages can be intentionally public if they teach features.
- Tags page size can grow from useful metadata, so size alone should not block it.
- `navigation.prune` may still work despite conflicting config, but the config should still be clarified.

## Acceptance Gates

Testing page governance:

- Every testing page has a class: public, lab, testing, archive, or local-only.
- Public nav contains no raw testing fixtures.
- Search index excludes raw testing pages.
- Sitemap exposure matches the chosen policy.

Search governance:

- Search index remains under warning threshold or has a documented reason.
- Search query test set passes.
- Search language changes are measured.

Navigation governance:

- `navigation.prune` and `navigation.expand` conflict is resolved.
- Generated HTML total is measured before and after.
- Mobile nav is checked.

Large-page governance:

- Pages above hard review have allowlist reasons or remediation tasks.
