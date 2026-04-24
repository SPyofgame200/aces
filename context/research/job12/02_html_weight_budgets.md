# HTML Weight Budgets

## Two-Phase Model

- Hold-line ceiling:
  - the current pre-implementation limit that should prevent regression
- Post-wave release target:
  - the stricter target that should apply after JS, CSS, and content-governance waves land

## Budgets

| Class | Current max or baseline | Hold-line ceiling now | Post-wave release target | Hard review after implementation |
| --- | ---: | ---: | ---: | ---: |
| home | 48,537 | 60 KB | 50 KB | 80 KB |
| article | 205,176 max, 64,679 avg | 220 KB | 120 KB typical target | 250 KB |
| lab | 64,282 max, 63,033 avg | 90 KB | 70 KB | 150 KB |
| testing | 1,293,773 max, 181,950 avg | 300 KB normal testing page ceiling | 180 KB for intentionally public testing pages | 800 KB |
| tag | 58,610 | 80 KB | 60 KB | 120 KB |

## Notes

- The testing hold-line ceiling assumes oversized fixtures should be classified and carved out, not silently treated as normal testing pages.
- The article release target is a typical target, not a universal ban. Large reference articles can remain above it if they have an explicit reason and pass the exception policy.
