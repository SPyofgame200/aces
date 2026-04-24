# Budget Matrix

## Official Field Thresholds

These come from current web.dev guidance and should be treated as user-experience targets.

| Metric | Target | Poor boundary | Notes |
| --- | --- | --- | --- |
| LCP p75 | 2.5 s or less | above 4.0 s | field target for main content loading |
| CLS p75 | 0.1 or less | above 0.25 | field target for visual stability |
| INP p75 | 200 ms or less | above 500 ms | field target for responsiveness |
| TTFB p75 | 0.8 s or less | above 1.8 s | rough guide, not a Core Web Vital |

## Project Output Budgets

These are ESACVN release budgets chosen from the current baseline.

| Surface | Current | Warning | Hard review | Ownership |
| --- | --- | --- | --- | --- |
| Nested generated-site shape under `site` | `site/.tmp_check` present | n/a | 0 allowed | deploy guard |
| Public `.map` files in default production output | 4 | n/a | 0 unless allowlisted | deploy guard |
| Search index size | 163,388 bytes | 250 KB | 500 KB | content governance |
| Search section docs | 205 | 300 | 600 | content governance |
| Normal page HTML | varies | 150 KB | 250 KB | content governance |
| Testing or lab page HTML | varies | 300 KB | 800 KB | content governance |
| Total generated HTML | 5,986,987 bytes | 7 MB | 10 MB | content governance |

## Project Request And Loading Budgets

These are phased budgets, not web standards.

| Surface | Current | Wave target | Hard review after relevant wave |
| --- | --- | --- | --- |
| Plain production page scripts | home page at 32 | 20 or fewer after JS wave | above 24 |
| Plain production page stylesheets | 63 or 64 | 35 or fewer after CSS wave | above 45 |
| Plain production page remote diagram or chart runtimes | global now | 0 when page lacks markers | any unexpected request |
| Plain production page decorative motion layer | near-global now | opt-in or gated by motion policy | any always-on decorative layer with no gate |

## Budget Rules

- A warning means the next job or patch must explain the overage.
- A hard review means the patch should pause until the overage has a deliberate reason or rollback plan.
- Internal budgets can tighten later, but only after the first release waves land.
