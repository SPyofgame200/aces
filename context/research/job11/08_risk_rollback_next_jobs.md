# Risk Rollback And Next Jobs

## Main Risks

- later jobs may keep using stale historical numbers
- marker definitions may drift and hide or inflate feature counts
- future scripts may optimize for the wrong pages because page classes stay mixed
- generated-output audits may be mistaken for browser-level truth

## Rollback Rules

- if a new marker proves noisy, fall back to the last exact working signature
- if a page class becomes ambiguous, split it rather than broadening it
- if a current count disagrees with old research, keep both and mark one historical
- keep generated-output and browser-output audits as separate layers

## New Follow-up Jobs

- job57: define a machine-readable representative-page manifest and marker manifest for the performance track.
- job58: design a reusable PowerShell audit script contract for generated HTML, external domains, and source-map checks.
- job59: audit historical-baseline drift across completed research jobs and mark which findings are current, historical, or guard-only.

## Next Research Job

Job 12 should define page-weight and request-count budgets by page class using the canonical content-page registry from this job.
