# Search Index Inventory

## Current Search Configuration

Search is enabled in `mkdocs.yml` through the Material search plugin.

Current configured separator:

```yaml
separator: '[\s\-,:!=\[\]()"/]+|(?!\b)(?=[A-Z][a-z])|\.(?!\d)|&[lg]t;'
```

Current generated search config:

- `lang`: `en`.
- `pipeline`: `stopWordFilter`.
- `fields`: title, text, tags.

Current cache policy:

- `/search/search_index.json`
- `Cache-Control: public, max-age=300`

## Generated Index Metrics

Current generated index:

- Path: `site/search/search_index.json`.
- Size: 163,388 bytes.
- Section documents: 205.
- Unique page locations after removing anchors: 55.
- Sitemap URLs: 68.

Largest indexed sections by text length:

- `wiki/dp/dp_sos/dp_sos/#code`: 7,146 characters.
- `wiki/dp/dp_sos/bruteforce_recursive/#code`: 6,978 characters.
- `wiki/dp/dp_sos/bruteforce_iterative/#code`: 6,212 characters.
- `wiki/dp/dp_sos/dp_sos/#code_1`: 6,203 characters.
- `wiki/dp/dp_sos/main_figure/`: 6,029 characters.
- `wiki/dp/dp_sos/dp_sos/#quy-hoạch-động-tổng-tập-con`: 6,029 characters.
- `tyrpese/`: 5,400 characters.
- `wiki/dp/dp_bitmask/dp_bitmask/#bài-toán-thứ-nhất`: 4,265 characters.

Pages with the most index entries:

- `wiki/special/common_mistakes/common_mistakes/`: 29 entries.
- `wiki/`: 16 entries.
- `tags/`: 16 entries.
- `wiki/dp/`: 13 entries.
- `wiki/dp/dp_sos/dp_sos/`: 10 entries.
- `wiki/lab/proof-ladder/`: 9 entries.
- `wiki/lab/`: 8 entries.

## Testing Page Search State

Current `exclude-search` config:

```yaml
exclude:
  - wiki/testing/*
```

Current search index still contains:

- `wiki/testing/`
- `wiki/testing/#index`

Interpretation:

- The wildcard appears to exclude most testing pages, but the testing index page still appears.
- This is likely because the index page location is represented as `wiki/testing/`, while the configured wildcard is aimed at files under `wiki/testing/*`.
- A later implementation should explicitly handle `wiki/testing/index.md` or use page front matter `search.exclude: true`.

## Lunr Asset Surface

Generated Lunr-related assets:

- 34 files.
- 906,715 bytes total.
- Largest file: `site/assets/javascripts/lunr/wordcut.js` at 677,463 bytes.

Important distinction:

- These files are copied into deploy output.
- Current HTML evidence does not prove all of them are loaded at runtime on every page.
- They still matter for deploy weight and cache surface.

## Search Quality Risk

The site has Vietnamese content, but current search language is English.

Risk:

- English stemming and stop-word behavior may produce weak Vietnamese search results.

Constraint:

- Material docs warn that adding languages increases JavaScript payload.

Decision:

- Do not add Vietnamese search support blindly.
- First build a small query test set for Vietnamese and English terms.
- Then compare payload and result quality with `lang: en` versus `lang: [en, vi]`.

## Proposed Search Budgets

Index byte budget:

- Current: 163,388 bytes.
- Warning: 250 KB.
- Hard review: 500 KB.

Section document budget:

- Current: 205.
- Warning: 300.
- Hard review: 600.

Testing search policy:

- Testing pages should be excluded from search unless explicitly promoted to lab or public documentation.
- The testing index page should follow the same rule as testing children.

Search quality gate:

- Maintain a query set with English, Vietnamese, C++ terms, and algorithm terms.
- Verify expected pages appear in the top results before changing language or separator.
