# Validation Matrix

| Concern | Current evidence | False-positive risk | Validation rule |
| --- | --- | --- | --- |
| Home budget | `site/index.html` is 48,537 bytes with 32 scripts and 64 styles | home page may change as navigation and theme content change | keep the exact file path in the representative-page set |
| Article budget | 45 pages, max 205,176 bytes, average 64,679.4 | article class includes several top-level sections with different content styles | keep article outlier list in every later budget review |
| Lab budget | 5 pages, max 64,282 bytes | lab may gain more interactive content later | recheck class count and max size before tightening |
| Testing budget | 14 pages, max 1,293,773 bytes | fixtures can distort the class average | separate fixtures and normal public testing pages |
| Tag budget | `tags/index.html` at 58,610 bytes | tags can grow with taxonomy breadth | recheck after tag expansion jobs |
| Search budget | no standalone search HTML route | easy to force search into the wrong page model | budget search as `search_index.json` plus Lunr support assets |
| Request-count budget | scripts and styles are still global | current counts are inflated before scope-reduction waves land | use phased budgets, not immediate hard gates |
| Remote resource budget | current counts use known remote resource hosts only | counting every external URL would overstate runtime cost | keep body links and load-time resources separate |

