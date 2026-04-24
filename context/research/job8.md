# Job 8 Runtime Interaction And Motion Policy Baseline

Date: 2026-04-21
Workspace: ESACVN old CP4CPP project
Scope: research only

## Improved Prompt Applied

Research the ESACVN runtime interaction layer with local evidence and primary sources. Focus on cursor effects, parallax, tooltips, footer effects, drag behavior, high-frequency listeners, and motion accessibility. Keep all output under `context/research`, avoid project config edits, record validation steps, and avoid immature optimization.

## Planning

Goal:

- Identify which runtime interaction scripts are global.
- Measure which decorative or interactive features reach most generated pages.
- Find lifecycle, listener, polling, and motion-safety risks.
- Define a practical motion policy for later implementation.

Input files:

- `yml/js.yml`
- `docs/assets/javascripts/aces-cursorify.js`
- `docs/assets/javascripts/aces-parallax.js`
- `docs/assets/javascripts/aces-focusify.js`
- `docs/assets/javascripts/aces-palettify.js`
- `docs/assets/javascripts/aces-footer-bubble.js`
- `docs/assets/javascripts/aces-comparify.js`
- `docs/assets/javascripts/aces-draggable-code-block.js`
- `docs/assets/javascripts/aces.js`
- `docs/assets/javascripts/aces-toc.js`
- `docs/assets/javascripts/aces-iconify.js`
- `docs/assets/styles`
- `site`
- `context/research/job_context.md`
- `context/research/job_backlog.md`

Output boundary:

- Create this report and fragments under `context/research/job8`.
- Update `context/research.md`.
- Update `context/research/job_context.md`.
- Update `context/research/job_backlog.md`.

Non-goals:

- No changes to `mkdocs.yml`, `yml`, `docs`, `site`, Python code, or deployment behavior.
- No removal of any feature during this research pass.
- No claim that a decorative effect must be deleted just because it is decorative.

## Research

Local configuration:

- `yml/js.yml` globally loads `tippy.min.js`, `scrollbar.js`, `progress-bar.js`, `aces.js`, `aces-toc.js`, `aces-iconify.js`, `aces-mermaid.js`, `aces-parallax.js`, `aces-focusify.js`, `aces-cursorify.js`, `aces-sliderify.js`, `aces-comparify.js`, `aces-markmapify.js`, `aces-containify.js`, `aces-table-sorter.js`, `aces-footer-bubble.js`, `aces-palettify.js`, and `aces-draggable-code-block.js`.

Local runtime evidence:

- Current listener scan shows `aces-cursorify.js` at 20 listeners, 1 `requestAnimationFrame`, 1 timer, and 1 `MutationObserver`.
- `aces-comparify.js` adds 13 listeners even though generated comparify output appears on only 1 page.
- `aces-draggable-code-block.js` adds 6 listeners per matching code block.
- `aces-footer-bubble.js` uses `window.onmousemove`, 2 window listeners, and timed element removal.
- `aces-cursorify.js` creates both cursor arrow and cursor trail unconditionally, then starts an endless animation loop.
- `aces-cursorify.js` attaches `touchmove` listeners without passive options and adds a new `window` `keyup` listener each time the page returns to visible state.
- `aces-cursorify.js` attaches `resize` to `document` instead of `window`, and passes resize event data to code that expects pointer coordinates.
- `aces-footer-bubble.js` overwrites `window.onmousemove` instead of composing with other listeners.
- `aces-focusify.js` and `aces-palettify.js` use Tippy with `followCursor`, `interactive`, `inertia`, and animated fill for small header controls.
- `aces-iconify.css` runs 4 infinite 1-second border animations around the logo.
- `aces-parallax.js` rewrites `.md-main` into a parallax wrapper on every page load.

Generated output reach:

- Generated output contains 68 HTML files.
- `cursorify-arrow` appears on 67 generated pages.
- `cursorify-focus` appears on 67 generated pages.
- `footer-bubble` appears on 67 generated pages.
- `focusify-wrapper` appears on 67 generated pages.
- `comparify-slider` appears on 1 generated page.
- `splitify` appears on 1 generated page.

CSS motion evidence:

- `aces-footer-bubble.css` currently contains the only direct `prefers-reduced-motion` override found in the audited motion styles.
- `aces-focusify.css`, `aces-iconify.css`, `aces-comparify.css`, `aces-splitify.css`, `aces-sliderify.css`, `aces-containify.css`, and `aces.css` all contain transitions or keyframe animations.
- `aces.css` sets `scroll-behavior: smooth`.

Primary source findings:

- Material for MkDocs recommends `document$.subscribe(...)` for third-party JavaScript initialization so behavior survives instant navigation correctly.
- MDN documents that `requestAnimationFrame()` matches repaint timing and is paused in most browsers for background tabs.
- MDN documents the Page Visibility API as the standard way to change behavior when a document becomes hidden or visible.
- MDN documents `prefers-reduced-motion` as the standard signal for removing, reducing, or replacing non-essential motion.
- MDN documents `matchMedia()` as the API for checking and observing media query state in JavaScript.
- MDN documents that `scroll` handlers can fire at a high rate and should avoid expensive work; it also notes that `requestAnimationFrame()` is not useful as a throttle for scroll handlers.
- Chrome Developers documents passive event listeners as a way to avoid scroll delay on touch and wheel listeners that never cancel scrolling.
- MDN documents `touch-action` as the way to tell the browser which touch gestures should remain browser-handled before listeners run.
- web.dev documents long tasks as main-thread work longer than 50 ms and recommends breaking up non-critical work.
- MDN documents `MutationObserver.observe()` and `disconnect()` as the standard lifecycle for DOM observation.

Sources are listed in `context/research/job8/00_source_register.md`.

## Analyze

The current interaction stack has a scope problem before it has a feature problem. Cursorify, focusify, footer bubbles, iconify, and parallax reach nearly every generated page, while only a small subset of those pages are likely to benefit from decorative motion. That means decorative behavior is effectively treated as core runtime.

The strongest risk is `aces-cursorify.js`. It is global, pointer-heavy, always allocates DOM, runs an endless animation loop, polls with `setInterval`, and contains lifecycle mistakes. The duplicate `window` `keyup` registration inside `visibilitychange` can grow over time. The resize path is also malformed, because it uses `document` for `resize` and then passes missing pointer coordinates into code that expects them.

The second risk is handler ownership. `aces-footer-bubble.js` uses `window.onmousemove`, which can silently replace another handler. It also creates a bubble on every mousemove while the footer is visible, then relies on timers to clean them up later. That is workable for a tiny lab effect, but too loose for a site-wide default.

The third risk is that motion accessibility is partial and inconsistent. Footer bubbles honor reduced motion, but the cursor arrow, cursor trail, logo border animation, follow-cursor tooltips, smooth scrolling, and other transitions keep running. That makes the motion model hard to reason about and hard to validate.

The fourth risk is that simple controls are paying for advanced tooltip behavior. Header controls do not need `followCursor`, interactive hover regions, or animated fill to explain "Zen mode" or "Change theme". Those settings are better suited to rich help panels than to tiny fixed header controls.

The fifth risk is lifecycle compatibility. Material’s documented `document$` lifecycle is the right future integration surface, but current custom scripts are mostly written as one-shot globals. Even without instant navigation enabled today, later adoption will be harder if initialization and teardown stay implicit.

## Refine

Recommended policy:

- Keep educational interactive widgets such as comparify and code dragging available, but page-local.
- Treat decorative cursor trails, bubble effects, and animated logo chrome as optional visual layers, not baseline runtime.
- Skip non-essential motion when `prefers-reduced-motion: reduce` is active.
- Skip decorative pointer effects on coarse-pointer or touch-first environments unless a page explicitly needs them.
- Replace `window.on...` assignments with owned listeners.
- Prefer pointer events or passive touch listeners when scrolling should remain browser-handled.
- Prefer static or plain Tippy tooltips for header controls over follow-cursor behavior.
- Use one initializer and one teardown path per feature family, aligned to Material `document$` for future compatibility.
- Keep polling as a last resort. Use visibility, pointer, focus, resize, and intersection signals before timers.

Later implementation order:

1. Add a shared motion gate that checks reduced motion, coarse pointer, and page markers before enabling decorative features.
2. Fix cursorify lifecycle correctness before any design polish: listener ownership, resize target, duplicate listeners, and interval polling.
3. Move footer bubble behavior behind page need or footer visibility with bounded emission.
4. Remove `followCursor` from small header control tooltips unless a later UX case proves it useful.
5. Add CSS reduced-motion overrides for all non-essential infinite animations.
6. Define a future `document$` runtime pattern before changing more custom scripts.
7. Validate desktop, mobile, touch, reduced-motion, and instant-navigation compatibility before broad rollout.

Next iteration should audit Cloudflare cache, headers, redirects, preview-domain behavior, source maps, and Pages Functions.
