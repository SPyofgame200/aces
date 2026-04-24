# Risk Register

## P0 Risks

- deploy output contamination through nested generated-site folders
- public production host becoming unreachable because canonical redirect outruns domain activation
- accidental public exposure of debug artifacts or unwanted source maps

## P1 Risks

- plain pages still paying for rare runtime libraries
- CSS consolidation breaking cascade or feature pages
- public testing content continuing to dominate deploy weight
- preview workflow disappearing because production redirect rules are too broad

## P2 Risks

- selector or animation micro-tuning consuming time before broad waste is removed
- field metrics remaining unknown after lab-only improvements
- later implementation waves drifting because representative pages were never fixed

## Mitigation Pattern

- set budgets before patching
- patch in waves
- validate representative pages every time
- keep rollback scoped to one wave
- let later jobs deepen measurement only after this framework stays stable
