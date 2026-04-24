# Build Output And Deploy Guard

Status: completed as research

## Why This Belongs In Job 2

The user asked to improve performance further with visualization and collapsibles. Runtime improvements will matter only if deploy output stays clean. Job1 found that `site/.tmp_check` is nearly another full generated site inside the deploy directory.

The runtime plan and deploy guard should move together:

- Runtime gating reduces page cost.
- Deploy hygiene prevents duplicate generated output from being uploaded.
- Both are needed before judging real production performance.

## Current Risk

Known baseline from job1:

- Non temporary generated site payload: 236 files, 11,457,315 bytes.
- `site/.tmp_check`: 230 files, 11,491,838 bytes.
- Cloudflare Pages deploy commands may point at `site`.

If `site/.tmp_check` remains under `site`, it can be deployed together with production files.

## Guard Requirements

MUST fail before deploy if forbidden paths exist under `site`.

Candidate forbidden paths:

- `site/.tmp_check`
- `site/.pytest_cache`
- `site/__pycache__`
- `site/.mypy_cache`
- `site/.ruff_cache`
- any nested temporary build folder created by checks

SHOULD report large files before deploy.

Candidate thresholds:

- Warn for HTML files over 250 KB.
- Warn for JS source maps over 250 KB.
- Warn for any single static asset over 750 KB unless allowlisted.
- Warn if total non temporary site size grows by more than a configured budget.

MAY allow source maps during local development.

- Production deploy can exclude or reject source maps.
- Preview deploy can keep source maps if debugging is needed.

AVOID deleting generated files automatically in the first guard.

- A guard should fail and explain.
- Cleanup should be explicit so the build cause can be fixed.

## Candidate Validation Commands

Research-only commands used already:

- `Get-ChildItem -Path site -Recurse -File | Where-Object { $_.FullName -notmatch '\\.tmp_check\\' } | Sort-Object Length -Descending | Select-Object -First 25`

Future implementation validation:

- Build site.
- Run the guard.
- Confirm it fails when `site/.tmp_check` exists.
- Move temporary checks outside `site`.
- Confirm the guard passes.
- Deploy to Cloudflare preview.
- Confirm preview URL has no `/.tmp_check/` path.

## Decision

Decision: implement before or alongside script gating.

Reason:

- It is a high-confidence risk.
- It is easy to validate.
- It keeps performance measurements honest.
