# Header Controls And Tooltip Policy

## Covered Files

- `docs/assets/javascripts/aces-focusify.js`
- `docs/assets/javascripts/aces-palettify.js`
- `docs/assets/javascripts/aces-iconify.js`
- `docs/assets/styles/aces-focusify.css`
- `docs/assets/styles/aces-iconify.css`

## Local Evidence

- `aces-focusify.js` assumes `.focusify-wrapper` exists and toggles a class on click.
- `aces-focusify.js` initializes Tippy with `followCursor: 'horizontal'`, `interactive: true`, `inertia: true`, and `animateFill: true`.
- `aces-palettify.js` uses the same Tippy style for the theme control.
- `aces-iconify.js` replaces the header logo image with a custom animated wrapper.
- `aces-iconify.css` runs four infinite one-second animations around the logo.
- `focusify-wrapper` appears on 67 generated pages.

## Risks

- Small header buttons pay for richer tooltip behavior than they need.
- Follow-cursor tooltips add pointer tracking cost to controls that are already obvious.
- Infinite logo animation competes with actual content focus and ignores reduced-motion state.
- Missing-element guards are weak, which raises template-compatibility risk.

## Practical Decision

- Keep the controls themselves.
- Lower the tooltip cost for simple header controls.
- Treat logo animation as optional brand chrome, not always-on behavior.
- Add reduced-motion coverage before keeping any infinite header animation.

## Preferred Future Shape

- Plain tooltip or title behavior for simple controls.
- Hover, focus, and click semantics that work the same without cursor tracking.
- Animated logo effects only on pages or modes where they are intentionally part of the design.
