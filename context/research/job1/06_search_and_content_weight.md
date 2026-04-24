# Search And Content Weight

## Finding

Search is moderate now, but content governance will matter as ESACVN grows.

Current evidence:

- site/search/search_index.json is 163,388 bytes.
- yml/plugins_website.yml excludes wiki/testing/* from search.
- Largest HTML page is site/wiki/testing/big-long-text/index.html at 1,293,773 bytes.
- testing comparify and sliderify pages are each around 277 KB generated HTML.
- DP SOS main article is around 205 KB generated HTML.

## Why It Matters

Material search scans generated HTML and builds a client-side index. Search remains simple and privacy-friendly, but more pages and large sections can increase:

- search index download weight
- search initialization time
- browser memory
- indexing cost during build
- noisy search results

The current exclude-search rule is a good start, but it only affects search. It does not remove large testing pages from production output.

## Improvement Options

Option A: keep testing pages deployed but excluded from search

- Good for preserving lab history.
- Weak for production payload and crawl clarity.
- Should include noindex metadata if these pages are not intended for public search.

Option B: move testing pages to lab/archive build mode

- Good for production clarity.
- Requires build-mode design.
- Requires redirects or preservation paths if URLs matter.

Option C: split large pages

- Good for user experience and search result quality.
- Can improve initial HTML cost.
- Must preserve educational flow.

Option D: add content budgets

- Example budgets:
  - normal article generated HTML target below 150 KB
  - lab/demo page generated HTML target below 300 KB
  - archived stress-test page allowed above budget with explicit metadata
  - search index review threshold at 250 KB, 500 KB, and 1 MB

## Avoid Premature Optimization

- Large teaching pages may be valuable.
- Search index size is currently not catastrophic.
- Do not split pages solely by byte count if it harms comprehension.
- Excluding content from search can hide useful learning material.

## Validation Plan

- Generate a page-size report after every major content batch.
- Track search_index.json size over time.
- Test search for key queries after any exclusion changes.
- Check that important DP pages remain discoverable.
- Decide production vs lab vs archive status before removing any page from output.

