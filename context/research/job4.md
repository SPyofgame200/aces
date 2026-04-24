# Job 4 - Deploy Hygiene And site/.tmp_check Guard Plan

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep analyze the ESACVN deploy surface before changing any project code. Work only inside `context/research`. Inspect how MkDocs builds, how `run.py -check` works, how Cloudflare files are generated, how Wrangler identifies the Pages output directory, and why `site/.tmp_check` is dangerous if it remains under `site`. Verify claims with primary MkDocs and Cloudflare docs. Produce a practical later implementation plan with guard rules, cleanup rules, validation gates, edge cases, rollback steps, and next research jobs.

## Planning Phase

Goal:

- Identify whether current repo scripts create `site/.tmp_check`.
- Define the exact deploy surface for Cloudflare Pages direct upload.
- Design a guard that blocks duplicate generated output and temporary directories from deployment.
- Design a cleanup flow that is explicit, path-safe, and separate from the guard.
- Keep the work as research only.

Non-goals:

- Do not edit `run.py`.
- Do not edit `py/cloudflare_config.py`.
- Do not edit `wrangler.toml`.
- Do not remove `site/.tmp_check` during this research pass.
- Do not deploy the site.

Main decision:

- The next implementation should add a deploy guard before any Wrangler Pages upload. The guard should fail on forbidden paths inside `site` and report cleanup instructions. Actual deletion should be a separate explicit command.

## Research Phase

Local files inspected:

- `run.py`
- `py/mkdocs_runner.py`
- `py/cloudflare_config.py`
- `wrangler.toml`
- `.github/workflows/ci.yml`
- `.gitignore`
- `tests/test_py_scripts.py`
- `context/research/job_context.md`

Local commands used for evidence:

- `Get-Content -Path .github\workflows\ci.yml`
- `Get-Content -Path run.py`
- `Get-Content -Path py\mkdocs_runner.py`
- `Get-Content -Path py\cloudflare_config.py`
- `Get-Content -Path wrangler.toml`
- `Get-ChildItem -Path site\.tmp_check -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum`
- `Get-ChildItem -Path .cache\tmp\mkdocs_u3x8znk9 -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum`
- `Get-Item -LiteralPath site\.tmp_check, .cache\tmp\mkdocs_u3x8znk9 -ErrorAction SilentlyContinue | Select-Object FullName,CreationTime,LastWriteTime,Length`
- `rg -n "pages deploy|wrangler|old-cp4cpp|cp4cpp-com|deploy" .github py run.py wrangler.toml`
- `rg -n "\.tmp_check|tmp_check" run.py py .github mkdocs.yml yml tests wrangler.toml`

Measured evidence:

- `site/.tmp_check` exists and contains 230 files totaling 11,491,838 bytes.
- `site/.tmp_check` was created on 2026-04-17 and last written on 2026-04-17.
- `.cache/tmp/mkdocs_u3x8znk9` exists and contains 232 files totaling 11,485,215 bytes.
- `.cache/tmp/mkdocs_u3x8znk9` was created on 2026-04-20 and last written on 2026-04-20.
- `site/.tmp_check` looks like a full generated MkDocs site, with top-level folders such as `assets`, `css`, `js`, `search`, `tags`, and `wiki`.
- `site/.tmp_check` does not contain current top-level `_headers` or `_redirects`.
- `.cache/tmp/mkdocs_u3x8znk9` contains a full generated site and does contain `_headers` and `_redirects`.
- Current targeted search found no repo script in `run.py`, `py`, `.github`, `mkdocs.yml`, `yml`, `tests`, or `wrangler.toml` that names `.tmp_check`.
- Current targeted search found no deploy command in `.github`, `py`, `run.py`, or `wrangler.toml`; only the generated project name and Cloudflare config generation were found.

## Primary-Source Research

Sources are recorded in `context/research/job4/00_source_register.md`.

Facts used in this plan:

- MkDocs writes built documentation to `site_dir`; the default output directory is `site`.
- `mkdocs build --clean` removes old files from the configured output directory before building.
- Cloudflare Pages direct upload with Wrangler deploys the build output directory passed to `wrangler pages deploy`.
- Cloudflare Pages direct upload documents a 20,000 file limit and 25 MiB file size limit for Wrangler uploads.
- Cloudflare Pages Wrangler configuration uses `pages_build_output_dir` as the Pages build output folder.
- This repo's generated `wrangler.toml` currently sets `pages_build_output_dir = "./site"`.

## Analysis Phase

Current repo behavior:

- `run.py` sets `TEMP`, `TMP`, and `TMPDIR` to `E:/Project/es.ac.vn/.cache/tmp`.
- `py/mkdocs_runner.py` patches `tempfile.mkdtemp` so Python temporary directories stay under the configured temp root unless a caller passes an explicit directory.
- `run.py build` and `run.py -check` invoke MkDocs build with `--clean`.
- `py/cloudflare_config.py` writes Cloudflare `_headers`, `_redirects`, and `wrangler.toml`.
- `.github/workflows/ci.yml` installs Python dependencies and runs `python run.py -check`.
- `wrangler.toml` points Pages output to `./site`.

Most likely cause:

- No current checked script was found that creates `site/.tmp_check`.
- The timestamp and the current temp-path logic make `site/.tmp_check` look like an older manual validation output, older agent artifact, or earlier tooling output.
- The exact producer is less important than the deploy rule: anything under `site` is part of the direct upload candidate unless a deploy tool explicitly excludes it.

Deploy risk:

- `site` is ignored by Git, so local generated artifacts can be invisible in review.
- `site/.tmp_check` roughly doubles generated site payload if uploaded.
- A nested generated site can expose duplicate pages, stale search files, stale sitemaps, and stale asset copies.
- Cloudflare direct upload takes one output directory; therefore the repo needs a local pre-upload guard.

## Guard Contract

The later guard should be a read-only check by default.

Suggested later file:

- `py/deploy_guard.py`

Suggested later command integration:

- `python run.py -deploy-check`
- Or `python py/deploy_guard.py --site-dir site`
- Run this after `python run.py -check` and before `npx wrangler pages deploy site --project-name=old-cp4cpp-com --branch=main`.

Fatal forbidden paths:

- `site/.tmp_check`
- `site/.cache`
- `site/tmp`
- `site/temp`
- `site/__pycache__`
- `site/.pytest_cache`
- `site/.mypy_cache`
- `site/.ruff_cache`
- Any nested folder under `site` whose name starts with `.tmp`
- Any nested folder under `site` that contains a second top-level generated-site shape, such as `index.html`, `search/search_index.json`, and `assets`

Warning paths:

- `site/**/*.map`
- `site/**/*.zip`
- Any single generated HTML file above the chosen HTML budget.
- Any single asset above the chosen asset budget unless listed as an intentional download.
- Empty generated CSS or JavaScript files.

Required guard output:

- Print the exact failing path.
- Print why it matters.
- Print the cleanup command or cleanup script to run later.
- Exit with non-zero status on fatal findings.
- Exit with zero status for warnings unless a strict flag is passed.

## Cleanup Flow

Cleanup should be explicit and separate from checking.

Suggested later command:

- `python py/deploy_guard.py --site-dir site --cleanup-known-temp`

Safety rules:

- Resolve `site_dir` and every deletion candidate with `Path.resolve()`.
- Ensure each candidate is inside the resolved `site_dir`.
- Delete only known generated temp paths.
- Print a dry-run plan by default.
- Require an explicit flag for deletion.
- Avoid deleting arbitrary glob matches outside the known forbidden list.

Preferred future layout:

- Keep validation builds under `.cache/tmp` or `.cache/check_site`.
- Keep generated deploy output under `site`.
- Keep research reports under `context/research`.
- Keep old snapshots outside `site` if they must be retained.

## Validation Phase

Validation already done in this research job:

- Confirmed `site/.tmp_check` exists.
- Confirmed it is a full duplicate generated site shape.
- Confirmed its file count and byte total.
- Confirmed current `.cache/tmp` contains current full-site temporary output outside `site`.
- Confirmed `run.py` routes temp environment variables to `.cache/tmp`.
- Confirmed `py/mkdocs_runner.py` patches Python temp directory creation.
- Confirmed `py/cloudflare_config.py` generates Cloudflare config and uses `site` as the default output target.
- Confirmed `wrangler.toml` points Pages output to `./site`.
- Confirmed CI currently runs `python run.py -check`.
- Confirmed no targeted current script reference to `.tmp_check` was found.

Validation required before implementation:

- Run `python run.py -check`.
- Run the new deploy guard while `site/.tmp_check` exists and verify it fails.
- Move or remove `site/.tmp_check` by an explicit user-approved cleanup path.
- Run the deploy guard again and verify it passes fatal checks.
- Run `python run.py -check` again and verify `.tmp_check` is not recreated.
- Verify generated `site/_headers`, `site/_redirects`, and `wrangler.toml` still exist after the build.
- If deployed later, verify `https://old-cp4cpp-com.pages.dev/.tmp_check/` and `https://old.cp4cpp.com/.tmp_check/` return 404.

## Edge Cases

- MkDocs `--clean` cleans the output directory it builds into, but a later manual copy can still place nested output inside `site`.
- Some tools create dot-prefixed folders for caches; inside `site`, those should be blocked unless explicitly documented.
- Source maps may be useful for debugging, so they should start as warnings before becoming fatal policy.
- `ACES.zip` is an intentional content download, so a large-file guard needs an allowlist.
- Cloudflare Pages Functions behavior can include a `functions` folder based on command location. ESACVN currently looks like a static archive, so the guard should focus on static assets first.
- Hidden files can still be present locally even when ignored by Git.

## Output Fragments

- context/research/job4/00_source_register.md
- context/research/job4/01_tmp_check_forensics.md
- context/research/job4/02_build_and_check_flow.md
- context/research/job4/03_cloudflare_deploy_surface.md
- context/research/job4/04_guard_contract.md
- context/research/job4/05_cleanup_flow.md
- context/research/job4/06_validation_matrix.md
- context/research/job4/07_risk_rollback_next_jobs.md

## Next Iteration

Job 5 should inventory CSS selectors and group render-blocking styles into base, feature, page, lab, and archive layers. It should stay context-only unless the user asks to implement.
