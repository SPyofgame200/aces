# Search And Tag Surface Budgets

## Search Surface

Current state:

- no dedicated `site/search/index.html`
- `search_index.json`: 163,388 bytes
- Lunr support assets: 34 files totaling 906,715 bytes

Budgets:

| Surface | Current | Hold-line ceiling now | Release target | Hard review |
| --- | ---: | ---: | ---: | ---: |
| `search_index.json` | 163,388 bytes | 250 KB | 200 KB | 500 KB |
| Lunr asset directory | 906,715 bytes | 1.0 MB | 900 KB | 1.5 MB |

## Tag Surface

Current state:

- `tags/index.html`: 58,610 bytes
- 31 scripts
- 63 styles

Tag page budgets should stay closer to home-page budgets than to heavy article budgets, because tags are a navigation and discovery surface.
