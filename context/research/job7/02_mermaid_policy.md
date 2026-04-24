# Mermaid Policy

## What It Does

Mermaid turns text diagram definitions into rendered diagrams. In this repo, `pymdownx.superfences` maps Mermaid fences to `<pre class="mermaid">`, and `aces-mermaid.js` loads Mermaid from Unpkg and renders the blocks in the browser.

## Current ESACVN State

- 12 Mermaid fences were found across 2 Markdown files.
- Generated Mermaid markers were found on 3 pages.
- `aces-mermaid.js` is loaded on most generated pages.
- `aces-mermaid.js` appends the Mermaid CDN script before it checks whether the page has Mermaid content.

## Source Research

Material for MkDocs documents Mermaid support through SuperFences and says the runtime is initialized when a page includes a Mermaid code block. Mermaid v10 recommends `mermaid.run` for complex integrations and documents `startOnLoad: false` for manual control.

## Performance Risk

The current custom loader makes pages without Mermaid pay a network and parse cost. This is a scope problem. It is not evidence that Mermaid itself should be removed.

## Correctness Risk

The current code uses older render behavior and suppresses render errors. Any replacement should preserve the current successful diagrams before moving to newer API usage.

## Recommendation

Keep Mermaid as an authoring option. Later implementation should:

- Check for `pre.mermaid` or `.mermaid` before loading Mermaid.
- Use one Mermaid integration path.
- Test generated diagrams on instant navigation and direct page loads.
- Consider build-time SVG output for stable core diagrams after authoring stabilizes.

Decision: keep, then gate by page need.
