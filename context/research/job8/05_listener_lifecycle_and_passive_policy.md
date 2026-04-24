# Listener Lifecycle And Passive Policy

## Primary Principle

Every feature should own its listeners, know when it starts, and know how it stops.

## Local Findings

- Current custom scripts mostly initialize once and never expose teardown.
- `aces-cursorify.js` adds global listeners and polling without a cleanup path.
- `aces-footer-bubble.js` uses a global assignment instead of owned listener registration.
- `aces-comparify.js` registers document listeners inside a loop over slider instances.
- Only a small subset of audited listeners currently declare passive options.
- `aces-markmapify.js` explicitly sets some listeners to `passive: false`.

## Source Guidance

- Material recommends `document$.subscribe(...)` for JavaScript initialization in documentation pages.
- Chrome Developers recommends passive listeners for touch and wheel handlers that never cancel scrolling.
- MDN recommends explicit media-query and lifecycle APIs instead of hidden implicit state.

## Practical Decision

- Use one feature initializer and one teardown path per feature family.
- Use passive touch or wheel listeners only when the feature never cancels browser scrolling.
- Keep `passive: false` only where the feature has a real cancelation need.
- Avoid repeated document-level listeners per widget instance when widget-local listeners will do.

## Future Validation

- Count listeners before and after each runtime patch.
- Check scroll performance on touch and trackpad input.
- Check Material instant navigation re-entry after moving to lifecycle-based initialization.
