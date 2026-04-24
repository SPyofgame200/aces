# Cursor And Parallax Policy

## What It Does

- `aces-cursorify.js` builds a custom arrow cursor, a focus burst effect, and a trail layer.
- `aces-parallax.js` rewrites `.md-main` into a parallax wrapper and inserts five background layers.

## Local Evidence

- `aces-cursorify.js` instantiates `CursorifyArrow`, `CursorifyFocus`, and `CursorifyTrail` immediately.
- The cursor script binds mouse, touch, keyboard, focus, visibility, and resize listeners at document scope.
- The cursor script starts an endless `requestAnimationFrame` loop and a `setInterval(..., 100)`.
- The cursor script adds another `window` `keyup` listener whenever visibility returns.
- The cursor script uses `document.addEventListener("resize", ...)`, which is the wrong target for resize.
- The cursor script sends malformed data through the resize path, because `move()` expects pointer-like fields.
- `aces-parallax.js` rewrites the main document structure on every page load and has no page guard.
- Generated output shows cursor elements on 67 pages, which means this is almost universal runtime.

## Risks

- Site-wide main-thread cost from constant pointer tracking and animation.
- Scroll risk from non-passive touch listeners that never call `preventDefault()`.
- Listener growth over time from repeated visibility recovery.
- Hidden correctness risk from assuming parallax target elements exist.
- Extra maintenance cost if later scripts depend on the original `.md-main` structure.

## Practical Decision

- Keep custom cursor behavior as an optional visual mode, not default runtime.
- Gate cursor effects by page marker, fine pointer, and reduced-motion state.
- Treat parallax as layout chrome that must prove page-level value before staying global.
- Fix lifecycle correctness before making the cursor prettier.

## Implementation Direction

- Introduce a shared motion gate before cursor initialization.
- Replace touch listeners with passive listeners or pointer events where browser scrolling should remain native.
- Remove polling and repeated visibility listeners.
- Move parallax behind a page marker or template-specific enablement.
