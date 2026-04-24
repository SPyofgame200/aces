# Release Scope And Baseline

## Representative Page Classes

- home page
- normal article page
- math page
- Mermaid page
- Markmap page
- lab or testing page
- search page
- tags page
- production host and preview host checks

## Current Measured Baseline

| Metric | Current baseline | Source job | Why it matters |
| --- | --- | --- | --- |
| Generated HTML pages | 68 | job1, job6, job7, job8 | release plan must measure more than the home page |
| Generated HTML total | 5,986,987 bytes | job6 | content growth is already material |
| Testing HTML total | 2,547,306 bytes | job6 | testing content dominates public output weight |
| Testing share of HTML | about 42.5 percent | job6 | governance matters as much as asset tuning |
| Home page scripts | 32 external scripts | job3 | plain pages are paying for rare features |
| Normal page stylesheets | 63 or 64 links | job5 | CSS scope is a first-order cost |
| Search index | 163,388 bytes | job6 | discoverability cost is measurable and growing |
| Search section docs | 205 | job6 | section growth needs control |
| Duplicate generated site | `site/.tmp_check`, 230 files, 11,491,838 bytes | job4 | fatal deploy-surface risk |
| Public source maps | 4 `.map` files | job1, job9 | deploy-output policy is unresolved |
| Global chart stack | Vega, Vega-Lite, Vega Embed, D3 on all 68 pages | job7 | large rare-feature waste |
| Decorative runtime reach | key motion markers on 67 pages | job8 | optional chrome behaves like baseline runtime |

## Release Reading

The baseline is already strong enough to justify action. ESACVN does not need more proof that broad global loading and public testing output are real. The remaining research should now sharpen validation and sequencing, not re-open the same diagnosis.
