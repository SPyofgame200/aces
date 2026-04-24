# Collapsible Policy

Status: completed as research

## Current State

ESACVN uses native MkDocs and pymdownx details output for collapsible blocks. It also adds custom feature scripts such as `aces-containify.js` and `aces-comparify.js`.

The strongest concern is `aces-containify.js`:

- It selects `.containify` on every page.
- It clones child nodes.
- It replaces the original details element with div-based custom markup.
- It removes native details behavior from the final interactive object.
- It makes the result depend mainly on hover state.

This is a performance concern and an accessibility concern. The browser already gives details a built-in disclosure model. Replacing it should require a strong reason.

## Primary Guidance

MDN documents that `details` creates a disclosure widget, uses `summary` as the label, supports the Boolean `open` attribute, supports a `toggle` event, and can use the `name` attribute to group disclosure widgets into accordions.

For ESACVN, that means:

- Use native details for normal collapsible teaching blocks.
- Use CSS selectors such as `details[open]` for styling.
- Use the `toggle` event for first-open initialization of expensive content.
- Use the `name` attribute for accordion-like behavior where validation proves it works for target browsers.

## Recommended Rules

MUST keep native details semantics for normal content.

- Avoid replacing `details` with divs when the block is still a disclosure.
- Keep `summary` as the user-facing control.
- Preserve keyboard operation.
- Preserve the `open` attribute as the state source.

MUST initialize expensive nested content only when needed.

- For a hidden diagram inside details, initialize on first `toggle` to open.
- For an offscreen diagram outside details, initialize through IntersectionObserver.
- For a diagram inside an offscreen details block, use both gates: page feature detected, then first open or near viewport.

SHOULD use CSS-first patterns.

- Use `details[open]` to style open state.
- Use lightweight transitions on opacity and transform.
- Avoid animating height directly for long content unless measured and contained.
- Respect reduced motion before adding animated collapsible effects.

SHOULD test `content-visibility` only on stable repeated blocks.

- Good candidates: lower-page lab panels, repeated large explanation sections, archived testing pages.
- Poor candidates: hero or first viewport content, active anchors, dynamic diagrams with uncertain height.
- Pair with `contain-intrinsic-size` to reduce scroll jumps.

AVOID using hover as the only reveal mechanism.

- Hover does not cover keyboard, touch, and screen reader flows.
- Hover-only content can create accidental layout shifts and discoverability problems.

## Containify Decision

Decision: replace later or redesign later.

Short-term policy:

- Do not add more containify usage until the behavior is redesigned.
- Keep existing content working during research.
- Later implementation should convert containify to native details styling or rename it as a non-disclosure card layout.

Long-term policy:

- If containify means "small metadata card", write it as static HTML/CSS or Markdown card output.
- If containify means "collapsible metadata block", keep it as details.

## Comparify Decision

Decision: keep as a lab feature, then make it robust before production use.

Required before production:

- Validate structure before transformation.
- If `.tabbed-content` or `.tabbed-labels` is missing, leave original details untouched.
- Require exactly two compared panels or provide a documented fallback.
- Use pointer events where possible.
- Attach global listeners only during an active drag.
- Recalculate height through ResizeObserver or an explicit open event, not on every document mousemove.

## Validation Gates

- Keyboard can open and close details.
- Screen reader labels still come from summary.
- Open state persists in HTML state, not only CSS hover state.
- Content remains readable when JavaScript fails.
- Nested collapsibles do not trigger duplicate initialization.
- Mobile touch flow works without hover.
