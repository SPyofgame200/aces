# Request Count Budgets

## Current Shape

- Home: 32 scripts, 64 styles
- Article average: 32.11 scripts, 63.8 styles
- Lab average: 32 scripts, 64 styles
- Testing average: 32.21 scripts, 64 styles
- Tag: 31 scripts, 63 styles

## Two-Phase Budgets

| Class | Hold-line scripts now | Release target scripts | Hold-line styles now | Release target styles | Known remote resource host target |
| --- | ---: | ---: | ---: | ---: | ---: |
| home | 32 | 18 | 64 | 36 | 3 |
| article | 35 | 20 | 64 | 38 | 3 |
| lab | 32 | 22 | 64 | 40 | 4 |
| testing | 35 | 24 | 64 | 42 | 4 |
| tag | 31 | 18 | 63 | 36 | 3 |

## Interpretation

- Hold-line counts are guardrails only.
- Release targets assume detector-first JavaScript loading and CSS scope reduction are already in place.
- Lab and testing targets are a little looser than home and tag targets because those pages may keep more specialized teaching UI.
