# Remote Assets, Privacy, And Offline Reliability

## Finding

ESACVN uses remote scripts and remote content while also enabling Material privacy and configuring offline support as an env-gated mode.

Remote global scripts in yml/js.yml:

- https://unpkg.com/tablesort@5.3.0/dist/tablesort.min.js
- https://unpkg.com/d3@6.7.0/dist/d3.min.js
- https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js
- https://cdn.jsdelivr.net/npm/vega@5
- https://cdn.jsdelivr.net/npm/vega-lite@5
- https://cdn.jsdelivr.net/npm/vega-embed@6

Other remote content:

- docs/about/index.md includes Popper and Tippy from unpkg.
- testing Neoteroi pages reference remote images.
- docs/blogs/.authors.yml references a remote Discord avatar.
- config includes social and external links.

## Source Research

Material privacy plugin:

- scans generated HTML for external assets
- downloads and rewrites asset references
- repeats recursively for assets referenced by scripts or styles
- does not execute scripts, so dynamically constructed URLs are missed

Material offline plugin:

- targets downloadable site directories
- keeps search working from file URLs
- should be scoped to offline distribution builds
- offline builds need special care for features using Fetch API

## Why It Matters

Remote assets can:

- fail under network restrictions
- add DNS, TLS, and connection setup work
- shift performance outside project control
- produce privacy risk
- produce inconsistent builds if dependencies change at the CDN edge

The privacy plugin can reduce this but should not be treated as a full bundler. The most reliable policy is explicit ownership:

- online build can allow selected CDNs only when justified
- release build should self-host stable third-party assets
- offline build should avoid remote assets

## Current Risk

Previous build checks showed Markmap remote script fetch failures from unpkg in the warning stream. This suggests the current setup already has restricted-network fragility.

## Suggested Improvements

- Define build modes:
  - local authoring
  - CI validation
  - production release
  - offline archive
  - lab/testing

- For production:
  - self-host heavy stable libraries or load them only on pages that need them
  - pin versions precisely
  - avoid empty analytics property scripts

- For offline:
  - enable offline plugin only in offline build
  - enable privacy asset fetching with a complete allowlist
  - disable analytics
  - verify file URL behavior

## Edge Cases

- Self-hosting large libraries can increase repo or output size.
- CDN libraries can be browser-cached across sites, but privacy and reliability tradeoffs still matter.
- Some plugins generate scripts independently of yml/js.yml.
- Dynamic URLs inside scripts may bypass Material privacy detection.
- Offline search behavior differs from hosted search behavior.

## Validation Plan

- Run build with network available and record external fetch warnings.
- Run a restricted-network build if feasible.
- Check generated HTML for remaining https:// script and stylesheet references.
- Open an offline build through file:// and test search.
- Test production deploy pages for console errors.

