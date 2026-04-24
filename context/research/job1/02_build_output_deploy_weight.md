# Build Output And Deploy Weight

## Finding

The generated site directory currently contains site/.tmp_check.

Evidence:

- site/.tmp_check exists.
- site/.tmp_check contains 230 files.
- site/.tmp_check size is 11,491,838 bytes.
- wrangler.toml uses pages_build_output_dir = "./site".

## Why It Matters

Cloudflare Pages deploy commands that upload site may include everything under site unless the deployment tool excludes it. A duplicate generated site inside the output directory can:

- increase upload time
- increase preview deploy size
- expose temporary validation output
- duplicate stale HTML, search assets, and source maps
- confuse future debugging because two generated sites exist in one output tree

This is a deploy hygiene risk before it is a browser performance risk.

## Likely Causes To Investigate Later

Possible producers:

- manual validation command using site/.tmp_check as a target
- custom test or local build command
- prior agent workflow
- a script that generated a secondary site under site

Current local evidence:

- run.py -check runs mkdocs build --clean without specifying site/.tmp_check.
- py/cloudflare_config.py writes _headers and _redirects into site, but does not create site/.tmp_check.
- docs does not contain a .tmp_check directory.

## Suggested Improvements

Safe implementation candidates for job2:

- Add a deploy guard that fails if site/.tmp_check exists before wrangler deploy.
- Add a validation command that checks forbidden output paths under site.
- Move temporary validation builds to .cache/tmp or another path outside site.
- Document a cleanup command for generated artifacts, with an explicit path safety check.

Potential future guard:

- forbid site/.tmp_check
- forbid site/.cache
- forbid site/tmp
- optionally forbid source maps in production after a debugging policy is decided

## Edge Cases

- Deleting site/.tmp_check manually is likely safe if it is generated, but this research job should not remove it.
- A future script might rely on site/.tmp_check for comparison, so job2 should identify the producer before cleanup.
- Some deploy tools ignore dot-prefixed directories, but relying on that without confirmation is weak deployment practice.

## Validation Before Implementation

- Run python run.py -check.
- Verify whether site/.tmp_check appears after a clean build from a clean site directory.
- Verify deploy command behavior with a dry-run or explicit file list if available.
- Add the guard only after confirming it does not break local serve.
- Recheck wrangler.toml still points to the intended output directory.

