# Runtime Interaction Inventory

## Global Script Surface

From `yml/js.yml`, these interaction-related scripts are loaded globally:

- `tippy.min.js`
- `scrollbar.js`
- `progress-bar.js`
- `aces.js`
- `aces-toc.js`
- `aces-iconify.js`
- `aces-parallax.js`
- `aces-focusify.js`
- `aces-cursorify.js`
- `aces-sliderify.js`
- `aces-comparify.js`
- `aces-footer-bubble.js`
- `aces-palettify.js`
- `aces-draggable-code-block.js`

## Listener And Timer Summary

- `aces-cursorify.js`: 20 listeners, 1 `requestAnimationFrame`, 1 timer, 1 `MutationObserver`
- `aces-comparify.js`: 13 listeners
- `aces-draggable-code-block.js`: 6 listeners, 2 timers
- `aces-footer-bubble.js`: 2 listeners, 1 timer, plus `window.onmousemove`
- `aces-toc.js`: 1 listener
- `aces.js`: 1 listener

## Generated Reach

- `cursorify-arrow`: 67 pages
- `cursorify-focus`: 67 pages
- `footer-bubble`: 67 pages
- `focusify-wrapper`: 67 pages
- `comparify-slider`: 1 page
- `splitify`: 1 page

## Key Inference

Most decorative behavior is currently treated as site-wide baseline runtime, while the truly page-specific widgets remain rare. The next implementation pass should shrink the default interaction surface before tuning the rare widgets.
