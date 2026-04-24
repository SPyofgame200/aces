# Validation Matrix

Created: 2026-04-20

## Research Validation Already Completed

Local evidence:

- `site/.tmp_check` exists.
- `site/.tmp_check` has 230 files and 11,491,838 bytes.
- `site/.tmp_check` was last written on 2026-04-17.
- `.cache/tmp/mkdocs_u3x8znk9` has 232 files and 11,485,215 bytes.
- `.cache/tmp/mkdocs_u3x8znk9` was last written on 2026-04-20.
- Current targeted search found no `.tmp_check` literal in `run.py`, `py`, `.github`, `mkdocs.yml`, `yml`, `tests`, or `wrangler.toml`.
- Current targeted search found no Wrangler deploy command in `.github`, `py`, `run.py`, or `wrangler.toml`.

Primary docs:

- MkDocs build command and output behavior checked.
- Cloudflare Pages direct upload checked.
- Wrangler Pages deploy command checked.
- Cloudflare Pages Wrangler config checked.

## Later Implementation Validation

Guard fails on current bad state:

- Run `python py/deploy_guard.py --site-dir site`.
- Expected: fatal failure for `site/.tmp_check`.

Guard explains clearly:

- Output includes path.
- Output includes reason.
- Output includes cleanup guidance.

Dry-run cleanup:

- Run `python py/deploy_guard.py --site-dir site --cleanup-known-temp --dry-run`.
- Expected: prints planned removal of `site/.tmp_check`.
- Expected: no file deletion.

Apply cleanup:

- Run `python py/deploy_guard.py --site-dir site --cleanup-known-temp --apply`.
- Expected: removes only known temp directory.
- Expected: refuses candidates outside `site`.

Guard passes after cleanup:

- Run `python py/deploy_guard.py --site-dir site`.
- Expected: no fatal findings.

Build does not recreate `.tmp_check`:

- Run `python run.py -check`.
- Run `Test-Path site\.tmp_check`.
- Expected: false.

Cloudflare files remain:

- Run `Test-Path site\_headers`.
- Run `Test-Path site\_redirects`.
- Expected: both true.

Deploy path remains correct:

- Read `wrangler.toml`.
- Expected: `pages_build_output_dir = "./site"`.

Remote post-deploy check:

- Request `https://old-cp4cpp-com.pages.dev/.tmp_check/`.
- Request `https://old.cp4cpp.com/.tmp_check/`.
- Expected: 404.

## Edge Validation

Path traversal safety:

- A cleanup candidate that resolves outside `site` must be rejected.

Symlink safety:

- If Windows symlinks or junctions appear under `site`, the guard should resolve paths before deletion.

Large file policy:

- Large source maps and ZIP files should warn first.
- Fatal policy requires a separate decision.

Generated-site detector:

- A normal content folder with `index.html` alone should not fail.
- A nested folder with `index.html`, `assets`, and `search/search_index.json` should fail.

## Professional Acceptance Gate

The guard is acceptable only when:

- It blocks the current `site/.tmp_check` state.
- It keeps current valid Cloudflare files.
- It avoids deleting without explicit apply mode.
- It prints enough information for a human to understand the failure.
- It can run on Windows and Linux CI.
