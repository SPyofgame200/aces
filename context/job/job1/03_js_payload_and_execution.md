# JavaScript Payload And Execution

## Finding

ESACVN currently loads many scripts globally from yml/js.yml.

The global list includes:

- tablesort
- d3
- jquery
- MathJax
- Vega
- Vega-Lite
- Vega Embed
- tippy
- progress-bar
- ACES custom scripts for toc, iconify, mermaid, parallax, focus, cursor, slider, comparify, markmap, containify, table sorter, footer bubble, palette, draggable code

## Evidence

- yml/js.yml lists all extra_javascript entries as plain strings.
- Generated site/index.html includes these scripts near the bottom of the document.
- MkDocs 1.5 supports extra_javascript objects with defer and async, but the repo currently uses plain strings.
- docs/assets/javascripts/jquery.min.js is 96,383 bytes.
- rg found current local jQuery usage only in docs/assets/javascripts/progress-bar.js.
- progress-bar.js is 598 bytes and only colors meter elements.

## Why It Matters

Every page pays parse and execution cost for features it may never use. This affects:

- first load
- Interaction to Next Paint risk
- mobile CPU time
- offline reliability
- privacy plugin work
- cache churn when global JS changes

web.dev long-task guidance treats large scripts and third-party scripts as common causes of main-thread blocking. ESACVN has both heavy first-party scripts and multiple third-party scripts.

## High-Value Candidates

Candidate A: rewrite progress-bar.js without jQuery

- Current dependency: jQuery only appears required by progress-bar.js.
- Benefit: removes 96 KB global dependency after validation.
- Risk: hidden plugin or page code might use jQuery indirectly.
- Validation: grep generated site and source for jQuery, $, and plugin references; test meter pages.

Candidate B: page-gate heavy libraries

- MathJax only where math exists.
- Vega family only where vegalite or chart blocks exist.
- D3 only where Markmap or D3-specific visualizations exist.
- tablesort only where article tables should be sortable.

Candidate C: page-gate custom feature scripts

- aces-markmapify only where markmap output exists.
- aces-comparify and aces-splitify only where those details classes exist.
- aces-sliderify only where sliderify blocks exist.
- aces-cursorify behind user preference or disabled for reduced-motion users.

Candidate D: use defer for safe local scripts

- MkDocs supports mapping syntax for extra_javascript.
- Script order matters, so defer must preserve dependency order where needed.
- Some scripts rely on immediate globals or DOM availability.

## Immature Optimization Risks

- Blind async can break dependency order.
- Removing MathJax globally can break pages with inline math unless page detection is correct.
- Removing D3 can break markmap.
- Removing tablesort can silently reduce table affordance.
- Deferring scripts that write during parse may change behavior.
- Material instant navigation is disabled now, but future support should use document$ lifecycle where appropriate.

## Validation Plan

Before implementation:

- Create a script/page feature inventory:
  - math syntax pages
  - vegalite pages
  - mermaid pages
  - markmap pages
  - table pages
  - comparify pages
  - sliderify pages
  - progress meter pages

After each JS change:

- python run.py -check
- generated HTML check for expected scripts on feature pages
- generated HTML check for missing scripts on plain pages
- browser console check on representative pages
- interaction test for navigation, search, code copy, tabs, mark-as-read, tables, math, charts, markmap, and glightbox

