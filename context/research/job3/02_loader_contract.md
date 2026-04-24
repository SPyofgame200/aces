# Loader Contract

Status: completed as research

## Purpose

The loader is a small foundation for future implementation. It should let ESACVN load expensive feature libraries only when generated page markers prove they are needed.

It should also give every feature the same lifecycle and cleanup model.

## Required Functions

`runWhenReady(init)`

- Uses `document$.subscribe(init)` when Material exposes `document$`.
- Falls back to DOMContentLoaded when `document$` is absent.
- Calls `init(document)` or `init(root)` with the current page root.
- Should support repeated calls without double-initializing old nodes.

`loadScriptOnce(url, options)`

- Returns a Promise.
- Returns the same Promise for repeated calls to the same URL.
- Supports ordered loading by awaiting one call before the next.
- Sets `script.async = true` by default for independent scripts.
- Allows `async = false` or explicit serial awaiting for dependencies.
- Rejects on load error.
- Marks the script with `data-aces-loader`.

`loadStyleOnce(href)`

- Optional for job5, but the contract should allow it.
- Returns a Promise or completed state.
- Prevents duplicate stylesheet tags.

`markInitialized(node, key)`

- Stores feature init state on nodes through `data-aces-init`.
- Prevents double transforms under future instant navigation.

`safeInit(name, fn)`

- Wraps a feature init so one failed feature does not stop other feature init.
- Records a concise console warning in development.
- Keeps fallback content visible.

## Dependency Loading Rules

Independent script:

- Use `async = true`.
- Example candidates: Mermaid when only Mermaid needs it, MathJax on math pages.

Ordered stack:

- Await dependencies in order.
- Example candidates: Vega, Vega-Lite, then Vega-Embed.
- Example candidates: Markmap dependencies if using `markmap-lib` and `markmap-view` directly.

Plugin-generated stack:

- Detect whether plugin already injected the library.
- Avoid loading a second copy.

## Lifecycle Rules

MUST:

- Feature detection happens before network loading.
- Feature init should receive a root node.
- Feature init should be idempotent.
- Feature init should preserve readable fallback content.
- Feature init should fail locally without breaking other features.

SHOULD:

- Use `document$` for Material compatibility.
- Use AbortController for temporary drag listeners.
- Use ResizeObserver for size recalculation.
- Use first-open `details` toggle for hidden expensive content.

AVOID:

- AVOID global scan plus global remote loading on every page.
- AVOID document mousemove as a permanent layout recalculation trigger.
- AVOID silently catching errors during feature rendering.
- AVOID replacing native details for normal disclosure behavior.

## Pseudocode

```js
const ACES = window.ACES || (window.ACES = {});
ACES.loaded = ACES.loaded || new Map();

ACES.loadScriptOnce = function (url, options = {}) {
  if (ACES.loaded.has(url)) return ACES.loaded.get(url);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.async = options.async !== false;
    script.dataset.acesLoader = "true";
    script.onload = () => resolve(script);
    script.onerror = () => reject(new Error("Failed to load " + url));
    document.head.appendChild(script);
  });
  ACES.loaded.set(url, promise);
  return promise;
};
```

## Validation

- Calling `loadScriptOnce` twice with the same URL creates one script tag.
- A failed URL rejects and does not stop unrelated feature init.
- Ordered dependency loading preserves global availability for libraries that depend on earlier globals.
- Re-running `runWhenReady` through `document$` does not double-render existing feature nodes.
