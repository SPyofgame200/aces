# Acceptance Gates

## Global Gates For Every Patch

- `python run.py -check` passes
- representative pages are rechecked
- no new forbidden path appears under `site`
- no new public `.map` file appears unless allowlisted
- no new public testing page is added without classification

## Wave 0 Gates

- deploy guard catches `site/.tmp_check`
- baseline measurement script or checklist is reusable
- representative page set is fixed in writing

## Wave 1 Gates

- plain production page no longer requests Mermaid, Markmap, Vega, Vega-Lite, Vega Embed, D3, or Tablesort when it has no matching markers
- math pages still typeset correctly
- Mermaid and Markmap pages still render
- no console errors appear when a rare feature is absent

## Wave 2 Gates

- plain page stylesheet count drops from the current 63 or 64
- custom admonitions still render
- lab and testing pages keep intentional styling
- no layout break appears on desktop or mobile checks

## Wave 3 Gates

- search index and sitemap match the chosen testing-page policy
- nav placeholders are gone from the public surface
- large fixture pages have explicit classification

## Wave 4 Gates

- reduced-motion mode removes non-essential motion
- no listener-growth bug remains in cursorify-class runtime paths
- tooltip behavior is simpler on small fixed controls

## Wave 5 Gates

- `old.cp4cpp.com` is active before production `pages.dev` redirect becomes mandatory
- preview-alias behavior is deliberate and documented
- HTML and source-map cache policy is explicit if changed
