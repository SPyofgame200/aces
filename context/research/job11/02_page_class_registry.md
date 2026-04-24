# Page Class Registry

## Canonical Classes

- home
- normal article
- heavy article
- feature article
- testing feature page
- large testing fixture
- tags page
- asset-side HTML

## Current Example Pages

- home:
  - `site/index.html`
- normal article:
  - `site/wiki/dp/dp_bitmask/dp_bitmask/index.html`
- heavy article:
  - `site/wiki/dp/dp_sos/dp_sos/index.html`
- feature article:
  - `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`
  - `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`
- testing feature page:
  - `site/wiki/testing/comparify/index.html`
  - `site/wiki/testing/neoteroi/index.html`
  - `site/wiki/testing/spyofgame/index.html`
- large testing fixture:
  - `site/wiki/testing/big-long-text/index.html`
- tags page:
  - `site/tags/index.html`
- asset-side HTML:
  - `site/assets/index.html`
  - `site/assets/admonitions/aces-admon/index.html`

## Current Counts

- all generated HTML: 68
- content and route HTML excluding `site/assets`: 66
- asset-side HTML: 2

## Rule

Future page-count budgets should use content and route HTML by default. Asset-side HTML should be tracked separately unless the specific job is auditing generated asset folders.
