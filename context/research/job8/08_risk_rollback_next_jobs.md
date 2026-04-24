# Risk Rollback And Next Jobs

## Main Risks

- Motion gating can accidentally hide a feature that was serving real content interaction.
- Cursor cleanup changes can break pointer affordance on pages that still expect the effect.
- Tooltip simplification can remove useful labels if fallback text is not preserved.
- Reduced-motion CSS can overshoot and suppress meaningful state transitions.
- Lifecycle changes can break future instant-navigation support if initialization order is unclear.

## Rollback Rules

- Change one motion family at a time.
- Keep old behavior easy to restore in Git history before broader runtime cleanup.
- Validate reduced-motion and touch behavior after each small patch.
- Prefer adding gates and guards before removing whole files.
- Keep decorative and educational interactions in separate change sets.

## Implementation Queue

1. Build a shared runtime motion gate for reduced motion, fine pointer, and page markers.
2. Repair cursorify lifecycle and remove timer or listener growth.
3. Rework footer bubble emission and listener ownership.
4. Simplify header tooltip behavior.
5. Add reduced-motion overrides for infinite or decorative CSS animations.
6. Move custom runtime initialization toward a `document$` compatible pattern.

## New Follow-up Jobs

- job51: audit pointer-event migration, `touch-action` contracts, and coarse-pointer fallbacks for custom widgets.
- job52: build a site-wide motion inventory and reduced-motion override map for CSS animations, transitions, and smooth scrolling.
- job53: audit header and footer chrome assumptions across layouts, including missing-element guards and runtime DOM rewrites.

## Next Research Job

Job 9 should audit Cloudflare cache, headers, redirects, preview-domain behavior, source maps, and Pages Functions.
