# Job 4 Source Register

Created: 2026-04-20
Purpose: primary-source references for deploy hygiene and guard planning

## MkDocs Sources

- MkDocs configuration: https://www.mkdocs.org/user-guide/configuration/
- MkDocs command line interface: https://www.mkdocs.org/user-guide/cli/
- MkDocs getting started deploy note: https://www.mkdocs.org/getting-started/

Relevant facts:

- MkDocs builds static documentation output into `site_dir`.
- The default output directory for a normal project is `site`.
- `mkdocs build --clean` removes old files from the output directory before building.
- `mkdocs build --site-dir` can override the output directory for that command.

## Cloudflare Sources

- Cloudflare Pages direct upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Cloudflare Wrangler Pages commands: https://developers.cloudflare.com/workers/wrangler/commands/pages/
- Cloudflare Pages Wrangler configuration: https://developers.cloudflare.com/pages/functions/wrangler-configuration/

Relevant facts:

- `wrangler pages deploy <BUILD_OUTPUT_DIRECTORY>` deploys the chosen output directory.
- `wrangler pages deploy [DIRECTORY]` describes `[DIRECTORY]` as the directory of static files to upload.
- Direct upload with Wrangler supports a single folder of assets.
- Direct upload limits listed by Cloudflare include 20,000 files and 25 MiB file size for Wrangler.
- `pages_build_output_dir` is the Cloudflare Pages build output folder in Wrangler config.
- `pages_build_output_dir` is required when using Wrangler configuration for Pages project configuration.

## Local Evidence Sources

- `run.py`
- `py/mkdocs_runner.py`
- `py/cloudflare_config.py`
- `wrangler.toml`
- `.github/workflows/ci.yml`
- `.gitignore`
- `tests/test_py_scripts.py`

Local facts:

- `wrangler.toml` currently sets `pages_build_output_dir = "./site"`.
- `run.py` sets `TEMP`, `TMP`, and `TMPDIR` to `.cache/tmp`.
- `py/mkdocs_runner.py` patches `tempfile.mkdtemp` to keep temp directories inside the configured temp root unless a caller passes a directory.
- `py/cloudflare_config.py` writes `_headers`, `_redirects`, and `wrangler.toml`.
- CI currently runs `python run.py -check`.
- Targeted local search found no current script reference to `.tmp_check`.

## Source Limits

- Cloudflare docs include example token placeholders. This research records only generic placeholder shapes and does not copy any credential-like value from local config comments.
- Cloudflare direct upload and Pages command docs are current enough for this job because they were fetched on 2026-04-20.
