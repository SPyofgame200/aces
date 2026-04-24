# Static SVG And Asset Policy

## What It Does

Static SVG serves diagram output directly as files. It loses some live editability and interactivity, but it is reliable, cacheable, inspectable, and cheap for the browser compared with runtime rendering stacks.

## Current ESACVN State

Existing SVG files under `docs/wiki`:

- `docs/wiki/dp/dp_sos/dp_sos-bruteforces-recursive.svg`: 127,941 bytes.
- `docs/wiki/dp/dp_sos/dp_sos-bruteforces-iterative.svg`: 112,596 bytes.
- `docs/wiki/dp/dp_sos/dp_sos-bruteforces-recursive-usage.svg`: 98,146 bytes.
- `docs/wiki/testing/test.svg`: 98,131 bytes.

## Performance Reading

The SVG files are larger than tiny diagrams, but they are local assets and cache well. For stable DP education diagrams, this is often better than making every reader load a JavaScript diagram engine.

## Correctness Reading

Static SVG can preserve exact diagrams across builds. It avoids remote service failures and runtime render changes after CDN library updates.

## Risks

- SVG can contain embedded scripts or external references if created from untrusted tools.
- Large inline SVG can increase HTML weight if embedded directly.
- Dark mode support can be weaker unless the SVG is designed for both themes or has light and dark variants.
- Text can be hard to read on mobile if the diagram is too dense.

## Recommendation

- Use SVG files for stable algorithm diagrams.
- Keep SVGs as files rather than inline HTML by default.
- Add SVG linting and security checks before accepting external SVGs.
- Add SVGO or equivalent optimization only after visual regression checks.
- Use `loading="lazy"` and explicit dimensions when possible.

Decision: prefer static SVG for stable core visuals, optimize later with visual checks.
