# Validation Plan And Next Jobs

## Validation Philosophy

Performance work must improve real user experience without damaging learning value. ESACVN should avoid immature optimizations such as deleting features only because they look large, adding lazy loading everywhere, or enabling aggressive compression without visual checks.

## Standard Performance Gates

Every implementation candidate should pass:

- python run.py -refresh
- python run.py -check
- generated HTML check for script and CSS presence
- source grep for removed dependencies
- browser console check
- visual check on representative pages
- performance check on representative pages

## Representative Pages

Use at least:

- /
- /wiki/
- /wiki/dp/
- /wiki/dp/dp_sos/dp_sos/
- /wiki/dp/dp_bitmask/dp_bitmask/
- /wiki/lab/
- /wiki/testing/comparify/
- /wiki/testing/sliderify/
- /wiki/testing/big-long-text/
- /tags/

## Metrics To Track

Build and deploy:

- total site bytes excluding temporary directories
- number of generated files
- source map bytes
- temporary output bytes
- build warnings
- deploy upload file count if available

Browser:

- total transferred bytes
- script parse and execution time
- long tasks over 50 ms
- CSS requests
- JS requests
- LCP candidate and timing
- CLS
- INP proxy through interaction testing
- console errors

Content:

- search_index.json bytes
- largest generated HTML files
- number of pages over budget
- pages excluded from search
- pages excluded from production if build modes are added

## Suggested Budgets For Discussion

These are starting budgets, not final rules.

- Normal article generated HTML: target below 150 KB.
- Heavy teaching article generated HTML: target below 250 KB.
- Lab or testing page generated HTML: target below 350 KB unless marked as stress test.
- Search index: review at 250 KB, 500 KB, and 1 MB.
- Global custom JS excluding Material: target below 50 KB after gating.
- Global custom CSS excluding Material: target below 75 KB after grouping.
- Production generated site: review at 15 MB, 25 MB, and 50 MB.

## Job 2 Plan

Title: Build Output Hygiene And Deploy Guard

Objectives:

- Find the producer of site/.tmp_check.
- Decide whether source maps should deploy.
- Design safe cleanup and guard logic.
- Prepare implementation plan without deleting files during research.

Fragments:

- temp-output-source.md
- deploy-guard-design.md
- source-map-policy.md
- cloudflare-upload-risk.md
- validation-checklist.md

## Job 3 Plan

Title: JavaScript Feature Gating

Objectives:

- Build a page-feature matrix.
- Identify which scripts are truly global.
- Design per-feature loading for MathJax, Vega, D3, Markmap, tablesort, jQuery, cursorify, and ACES scripts.
- Define compatibility with future Material instant navigation.

## Job 4 Plan

Title: CSS Layering And Render Path

Objectives:

- Map CSS files to generated selectors.
- Identify empty, duplicate, page-only, feature-only, and base styles.
- Design a safe grouping or gating strategy.

