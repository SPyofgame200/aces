# Job 12 Page Weight And Request Count Budgets By Page Class

Date: 2026-04-22
Workspace: ESACVN old CP4CPP project
Scope: research only

## Improved Prompt Applied

Define page-weight and request-count budgets for ESACVN by page class using the audit contract from job11 and the release framework from job10. Use current generated output as the baseline, separate content pages from asset-side HTML, and keep the budgets realistic for staged implementation. Record exceptions, false-positive risks, and validation rules so later implementation jobs can use the budgets without drifting.

## Planning

Goal:

- Turn the current generated output into class-specific HTML and request budgets.
- Separate immediate no-regression ceilings from stricter post-wave release targets.
- Cover home, article, testing, lab, search, and tag surfaces.
- Define exception rules for heavy reference pages and oversized testing fixtures.

Input files:

- `context/research/job10.md`
- `context/research/job11.md`
- `context/research/job_context.md`
- `context/research/job_backlog.md`
- generated HTML under `site`
- `site/search/search_index.json`
- `site/assets/javascripts/lunr`

Output boundary:

- Create this report and fragments under `context/research/job12`.
- Update `context/research.md`.
- Update `context/research/job_context.md`.
- Update `context/research/job_backlog.md`.

Non-goals:

- No implementation of budgets in scripts or CI yet.
- No route removal, content moving, or config edits.
- No assumption that every page class should share the same final request budget.

## Research

Current content-page classification:

- Home pages: 1
- Article pages: 45
- Lab pages: 5
- Testing pages: 14
- Tag pages: 1
- Search HTML pages: 0
- Content and route HTML pages excluding `site/assets/**/*.html`: 66

Current page-class baselines:

- Home:
  - 48,537 bytes
  - 32 external scripts
  - 64 stylesheet links
  - 5 known remote resource hosts
- Article:
  - 2,910,573 total bytes across 45 pages
  - 64,679.4 average bytes
  - 205,176 max bytes
  - 32.11 average external scripts
  - 63.8 average stylesheet links
  - 5 known remote resource hosts
- Lab:
  - 315,163 total bytes across 5 pages
  - 63,032.6 average bytes
  - 64,282 max bytes
  - 32 average external scripts
  - 64 average stylesheet links
  - 5 known remote resource hosts
- Testing:
  - 2,547,306 total bytes across 14 pages
  - 181,950.43 average bytes
  - 1,293,773 max bytes
  - 32.21 average external scripts
  - 64 average stylesheet links
  - 5.21 known remote resource hosts
- Tag:
  - 58,610 bytes
  - 31 external scripts
  - 63 stylesheet links
  - 5 known remote resource hosts

Current search surface baseline:

- `site/search/index.html` does not exist.
- `site/search/search_index.json` is 163,388 bytes.
- `site/assets/javascripts/lunr` currently contains 34 files totaling 906,715 bytes.
- Search is therefore a support-payload surface, not a standalone HTML route in the current output.

Current outliers:

- `wiki/testing/big-long-text/index.html`: 1,293,773 bytes
- `wiki/testing/comparify/index.html`: 277,396 bytes
- `wiki/testing/sliderify/index.html`: 277,307 bytes
- `wiki/dp/dp_sos/dp_sos/index.html`: 205,176 bytes
- `wiki/dp/dp_sos/bruteforce_recursive/index.html`: 116,288 bytes
- `wiki/special/common_mistakes/common_mistakes/index.html`: 116,145 bytes

Current request-count outliers:

- 35-script pages:
  - `wiki/dp/dp_sos/bruteforce_iterative/index.html`
  - `wiki/dp/dp_sos/bruteforce_recursive/index.html`
  - `wiki/dp/dp_sos/bruteforce_recursive_diagram/index.html`
  - `wiki/dp/dp_sos/dp_sos/index.html`
  - `wiki/testing/neoteroi/index.html`
- 63-style pages are mostly lighter article or top-level pages such as `about`, `blogs`, `summary`, `tags`, and `tyrpese`.

Primary source findings:

- web.dev defines performance budgets as limits on metrics that affect site performance, including page weight and request counts.
- Chrome Lighthouse documents request count and transfer size as diagnostic signals that can improve user-facing metrics when reduced.
- Chrome Lighthouse documents third-party code as a meaningful performance category, which supports tracking remote resource hosts separately from local assets.

Sources are listed in `context/research/job12/00_source_register.md`.

## Analyze

The main design choice for this job is phased budgets. ESACVN currently exceeds the likely healthy request shape for almost every page class because global JavaScript and CSS loading are still in place. If the budgets were written as immediate hard gates, they would be accurate as ideals but useless as release controls. So the right model is:

- a hold-line ceiling that prevents the current output from getting worse before the relevant wave lands
- a post-wave target that becomes the real goal after JavaScript, CSS, and content-governance work are implemented

The second design choice is that search needs its own type of budget. There is no dedicated search route HTML page in the current site, so it would be incorrect to force search into the same HTML budget model as home or article pages. The right budget is a search surface budget for `search_index.json` and Lunr support assets.

The third design choice is that oversized pages need explicit exception handling rather than silent tolerance. `big-long-text` is far beyond any normal public-page budget, but it may still have value as a fixture. The right policy is to mark such pages as fixture, archive, lab-only, or split candidate. The same applies to heavy but still educational pages like `dp_sos`, which should not be grouped with a 48 KB homepage without context.

The fourth design choice is that remote resource budgets should count emitted remote resources, not every external URL in content. Body links to Codeforces, Wikipedia, or GitHub do not belong in the same budget category as `unpkg`, `jsdelivr`, font providers, analytics scripts, or Kroki image URLs.

## Refine

Recommended budget model:

- Home, article, lab, testing, and tag pages get HTML, script, stylesheet, and remote-resource budgets.
- Search gets support-payload budgets, not HTML-route budgets.
- Every class gets two thresholds:
  - hold-line ceiling for the current pre-implementation phase
  - post-wave release target after the relevant optimization waves land

Recommended next use:

- job13 can keep these budgets as input while profiling build cost
- implementation waves should use the hold-line ceilings first
- once JS and CSS scope-reduction waves land, the stricter release targets become the gating numbers

Next iteration should profile build-time cost in job13, because the page-class budgets are now stable enough to pair with build-side measurement.
