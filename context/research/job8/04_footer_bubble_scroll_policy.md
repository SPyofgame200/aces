# Footer Bubble And Scroll Policy

## What It Does

`aces-footer-bubble.js` creates a bubble element on pointer movement when the footer is visible, then removes the bubble with a timer.

## Local Evidence

- The script uses `window.onmousemove = ...` instead of `addEventListener`.
- Bubble creation runs once per mousemove while the footer is visible.
- Bubble removal relies on `setTimeout(..., 2702)`.
- Footer visibility is checked with computed style plus viewport bounds.
- `footer-bubble` appears on 67 generated pages.
- `aces-footer-bubble.css` is the only currently audited motion style with a reduced-motion override.

## Risks

- `window.onmousemove` can override another feature silently.
- Bubble creation rate is unbounded relative to pointer rate.
- Timed cleanup can create bursty DOM churn near the footer.
- The visibility predicate is strict enough to flap near viewport edges.

## Practical Decision

- Keep the footer bubble effect as a lab or opt-in visual layer.
- Avoid site-wide pointer-driven emission by default.
- Preserve the existing reduced-motion direction and extend the same policy to similar effects.

## Implementation Direction

- Replace `window.onmousemove` with an owned listener.
- Emit bubbles at a bounded rate.
- Prefer footer intersection state over repeated geometry checks when possible.
- Keep a hard cap on live bubble nodes during any future implementation.
