# Risk Rollback And Next Jobs

## Main Risks

- Runtime loader changes can break Material instant navigation.
- Markmap ownership changes can break pan and zoom behavior.
- Kroki POST mode can change generated file paths.
- PlantUML local rendering can fail on machines without Java or PlantUML.
- Static SVG optimization can alter text, arrows, or theme contrast.
- Vega gating can break future charts if a hidden include adds `vegalite` content.

## Rollback Rules

- Keep old global script config available in Git history before any implementation pass.
- Change one visual family at a time.
- Validate direct load and instant navigation before moving to the next family.
- Prefer adding page-gated loaders before removing plugin config.
- Preserve source diagrams even if generated output changes.

## Implementation Queue

1. Add an audit script or command recipe for visual markers and visual script URLs.
2. Gate Vega stack first because current source has no `vegalite` marker.
3. Gate Mermaid through marker detection while preserving current output.
4. Resolve Markmap duplicate loading.
5. Convert Kroki production pages to local assets or move Kroki examples to lab-only.
6. Decide whether `build_plantuml` has a real source tree.
7. Add SVG optimization checks for stable diagrams.
8. Add screenshot tests for visual pages.

## Next Research Job

Job 8 should audit interaction handlers, animations, custom cursor behavior, scroll effects, parallax, high-frequency event listeners, and accessibility-safe motion policy.
