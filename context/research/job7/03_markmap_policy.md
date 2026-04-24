# Markmap Policy

## What It Does

Markmap turns Markdown structure into an interactive mind map. This is useful for overview pages, recursion trees, and concept maps where expansion and visual hierarchy help learning.

## Current ESACVN State

- Markmap appears in 3 Markdown files.
- Generated Markmap markers appear on 5 pages.
- `markmap` plugin is enabled with D3 6.7.0, Markmap Lib 0.14.1, and Markmap View 0.14.0.
- `yml/js.yml` also loads D3 globally and loads `aces-markmapify.js` globally.
- Generated Markmap pages include plugin-injected D3 and Markmap scripts, then later include the global D3 and ACES Markmap script again.

## Source Research

MkDocs Markmap supports fenced `markmap` blocks and `.mm.md` includes. Its advanced settings allow disabling default assets and supplying project-owned scripts. Markmap autoloader renders matching `.markmap` elements automatically, or can be configured for manual rendering.

## Performance Risk

Markmap pages currently risk duplicate D3 and Markmap runtime loading. Non-Markmap pages also pay for D3 and custom Markmap support through global config.

## Correctness Risk

The custom `aces-markmapify.js` attaches many event handlers to Markmap elements and assumes internal zoom state exists. Plugin rendering and custom post-processing should be tested together before any decision.

## Recommendation

Keep Markmap as an interactive learning feature, but assign ownership clearly:

- Prefer plugin-owned rendering for normal Markmap fences.
- Keep custom ACES behavior only if it provides proven value beyond the plugin.
- Disable plugin default assets only if local project assets replace them cleanly.
- Avoid loading D3 and Markmap on pages without Markmap markers.

Decision: keep, then remove duplicate loading path later.
