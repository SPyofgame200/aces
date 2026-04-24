# Risk, Rollback, And Next Jobs

Status: completed as research

## Main Risks

P0:

- Removing global libraries before replacement modules are validated can break feature pages.
- Markmap can double-load because the plugin and custom code both touch Markmap libraries.
- MathJax config must exist before the MathJax component script loads.

P1:

- Material instant navigation could later cause double initialization if nodes are not marked.
- Comparify can break the rest of the script chain if malformed content throws.
- Tablesort can change educational table meaning if applied globally.
- Sliderify and splitify naming mismatch can lead to fixing the wrong feature.

P2:

- Over-gating can hide small UI enhancements that users expect everywhere.
- Loading feature CSS on demand may cause flash or layout shift if done too early in the migration.
- Measuring only page weight can miss main-thread handler problems.

## Rollback Plan

Safe rollback for any feature:

- Restore its old `extra_javascript` entry in `yml/js.yml`.
- Disable the new feature module from `yml/js.yml`.
- Rebuild.
- Verify the feature page works.

Safe rollback for the loader:

- Leave `aces-runtime.js` unused.
- Restore old direct scripts.
- Rebuild.

Safe rollback for comparify:

- Keep old file available.
- Revert only the comparify include.
- Avoid content edits during the same patch.

Safe rollback for MathJax:

- Restore global MathJax CDN entry.
- Restore existing config script behavior.
- Rebuild and verify arithmatex pages.

## Recommended Next Jobs

Job 4:

- Isolate why `site/.tmp_check` exists.
- Define deploy guard implementation.
- Decide whether checks should write outside `site`.
- Produce a cleanup and validation plan.

Job 5:

- Inventory CSS selectors.
- Split global CSS into base, feature, lab, and archive classes.
- Decide which feature CSS can load on demand after JS gating.

Job 6:

- Search and content-size governance.
- Decide production policy for `wiki/testing`.
- Define large-page and search-index budgets.

Job 7:

- Diagram plugin build modes.
- Compare Mermaid runtime rendering, Kroki, PlantUML, Markmap plugin output, and static SVG output.
- Decide when diagrams should be build-time assets.

Job 8:

- Runtime interaction handlers and motion policy.
- Audit cursorify, parallax, footer bubbles, draggable code blocks, comparify, splitify, and animation CSS.

## Implementation Readiness

Ready soon:

- Mermaid gating.
- Vega global removal.
- Progress-bar plain JS rewrite.
- Base null guards.

Needs more research:

- Markmap duplicate path.
- CSS feature splitting.
- Splitify vs sliderify ownership.
- Build-time diagram alternatives.

Needs browser validation:

- Comparify pointer and resize behavior.
- Containify native details redesign.
- Content visibility on long pages.
