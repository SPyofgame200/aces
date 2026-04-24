# Reduced Motion And Mobile Policy

## Current State

- Footer bubbles honor reduced motion.
- The custom cursor, logo border animation, tooltip follow-cursor behavior, smooth scrolling, and several widget animations do not currently show the same protection in the audited files.
- Touch and coarse-pointer behavior is inconsistent across the motion scripts.

## Source Guidance

- `prefers-reduced-motion` is the standard signal for removing or reducing non-essential motion.
- `matchMedia()` is the JavaScript hook for reading and reacting to that signal.
- `touch-action` defines which touch gestures the browser should keep handling.
- `touchmove` frequency is browser and hardware dependent, so code should not assume a stable event rate.

## Practical Decision

- Decorative motion should default to off when reduced motion is requested.
- Decorative cursor behavior should default to off on coarse-pointer contexts.
- Educational interactions may stay available on touch, but should not depend on decorative hover behavior.
- Smooth scrolling should be treated as non-essential motion and reviewed together with the broader motion gate.

## Future Validation

- Validate desktop fine pointer.
- Validate mobile touch.
- Validate reduced motion at OS level and through browser emulation where possible.
- Validate that content remains readable and complete with all decorative motion disabled.
