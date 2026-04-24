# Large Page Budgets

## Generated HTML Baseline

Current generated HTML:

- 68 HTML files.
- 5,986,987 bytes total.

Largest generated HTML pages:

- `site/wiki/testing/big-long-text/index.html`: 1,293,773 bytes.
- `site/wiki/testing/comparify/index.html`: 277,396 bytes.
- `site/wiki/testing/sliderify/index.html`: 277,307 bytes.
- `site/wiki/dp/dp_sos/dp_sos/index.html`: 205,176 bytes.
- `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`: 116,288 bytes.
- `site/wiki/special/common_mistakes/common_mistakes/index.html`: 116,145 bytes.
- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`: 111,562 bytes.
- `site/wiki/dp/dp_bitmask/dp_bitmask/index.html`: 108,725 bytes.

## Source Markdown Baseline

Largest source Markdown pages:

- `docs/wiki/testing/big-long-text.md`: 402,540 bytes.
- `docs/wiki/testing/comparify.md`: 48,626 bytes.
- `docs/wiki/testing/sliderify.md`: 48,584 bytes.
- `docs/wiki/dp/dp_sos/bruteforce_iterative.md`: 13,237 bytes.
- `docs/tyrpese/index.md`: 7,737 bytes.
- `docs/wiki/testing/neoteroi.md`: 7,514 bytes.

## Category Baseline

Generated HTML by broad group:

- `wiki/testing`: 14 pages, 2,547,306 bytes.
- `wiki/dp`: 24 pages, 1,670,914 bytes.
- `wiki/special`: 9 pages, 571,959 bytes.
- `wiki/lab`: 5 pages, 315,163 bytes.
- `blogs`: 3 pages, 163,262 bytes.
- `assets`: 2 pages, 106,798 bytes.

Source Markdown by broad group:

- `wiki/testing`: 14 pages, 515,062 bytes.
- `wiki/dp`: 24 pages, 50,193 bytes.
- `wiki/special`: 9 pages, 9,441 bytes.
- `wiki/lab`: 5 pages, 8,528 bytes.

## Proposed Page Budgets

Normal public pages:

- Warning: 150 KB generated HTML.
- Hard review: 250 KB generated HTML.

Curated lab pages:

- Warning: 300 KB generated HTML.
- Hard review: 800 KB generated HTML.

Raw testing pages:

- Warning: 300 KB generated HTML.
- Hard review: 800 KB generated HTML.
- Pages over hard review should be local-only, archive, split, or converted to generated fixtures.

Source Markdown:

- Warning: 50 KB.
- Hard review: 150 KB.
- Fixture review: any Markdown file above 300 KB.

Generated HTML total:

- Warning: 7 MB.
- Hard review: 10 MB.

## Decisions By Current Data

`big-long-text`:

- Above hard review for testing generated HTML.
- Above fixture review for source Markdown.
- Candidate for local-only or excluded fixture.

`comparify`:

- Below testing hard review but above normal public hard review.
- Candidate for lab curation and feature split.

`sliderify`:

- Below testing hard review but above normal public hard review.
- Candidate for lab curation and naming cleanup.

`dp_sos`:

- Above normal warning but below hard review.
- Candidate for content split only if reader experience suffers.

`bruteforce_recursive`, `common_mistakes`, `bruteforce_iterative`, `dp_bitmask`:

- Below normal warning or close enough to monitor.
- No immediate action.

## Budget Enforcement Idea

Later read-only script:

- scan generated `site/**/*.html`;
- exclude `site/.tmp_check`;
- group by path prefix;
- print warnings and hard reviews;
- detect `wiki/testing` pages in sitemap;
- print search index size;
- print largest source Markdown files;
- exit non-zero only in strict mode.

Default mode:

- report only.

Strict mode:

- fail when a hard review threshold is exceeded and no allowlist reason exists.

Allowlist rule:

- allowlist entries need path, threshold, reason, owner, and review date.
