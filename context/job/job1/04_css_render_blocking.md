# CSS Render Blocking

## Finding

ESACVN globally loads many CSS files through yml/css.yml.

Groups:

- plugin styles
- ACES styles
- all admonition styles
- lab styles

Some linked files are empty:

- docs/assets/styles/aces-toc.css
- docs/assets/styles/aces-palettify.css

Related empty JS:

- docs/assets/javascripts/scrollbar.js

## Why It Matters

CSS is render-blocking by default. Even small files create extra requests unless bundled, cached, or HTTP/2 multiplexing hides most of the cost. Many small stylesheets also make ownership harder:

- harder to know which page needs which CSS
- easier to keep dead files listed forever
- harder to reason about critical path
- harder to move feature styles behind page gates later

## Current Evidence

Largest source CSS files:

- neoteroi.css: 59,076 bytes
- aces-comparify.css: 12,348 bytes
- aces-splitify.css: 11,009 bytes
- direction-aware-backup.css: 9,936 bytes
- direction-aware.css: 9,502 bytes
- aces-sliderify.css: 6,586 bytes
- aces.css: 5,157 bytes

Generated non temporary CSS:

- 66 CSS files
- 388,539 bytes total

## Suggested Improvement Model

Use four style layers:

1. Base

- Site-wide typography corrections.
- Core ACES theme variables.
- Small stable layout rules.

2. Feature

- Comparify.
- Splitify.
- Sliderify.
- Markmapify.
- Cursorify.
- Lab.
- Tippy additions.

3. Admonition

- Only keep global if admonitions appear across most article pages.
- Otherwise group into a single admonition bundle.

4. Archive and testing

- Styles only needed by old testing pages.
- Candidates for lab-only or archive-only loading.

## Avoid Premature Optimization

- Do not split critical base CSS so far that it increases request count without reducing blocking work.
- Do not remove plugin CSS before checking generated HTML classes.
- Do not optimize only by byte size; a small CSS file that blocks every page and causes layout shift may matter more than a larger file loaded only on a rare page.
- Do not merge everything into one file if future feature-gating is the goal.

## Validation Plan

- Count CSS requests on home, wiki index, DP article, lab page, testing page.
- Confirm each proposed feature CSS has at least one matching selector in generated HTML.
- Confirm empty linked files have no functional purpose.
- Run visual checks before and after each style movement.
- Check mobile width pages for layout shift and overflow.

