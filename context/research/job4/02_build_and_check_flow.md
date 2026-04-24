# Build And Check Flow

Created: 2026-04-20

## Current run.py Flow

`run.py` defines a temp root:

- `ROOT / ".cache" / "tmp"`

Before running subprocesses, it sets:

- `TEMP`
- `TMP`
- `TMPDIR`

All three point to `.cache/tmp`.

## Build Command

`run.py build` flow:

- Run `yaml_joining.py`.
- Run `theme_joining.py`.
- Run `cloudflare_config.py`.
- Run MkDocs with `build --clean`.
- Run `cloudflare_config.py` again.

## Check Command

`python run.py -check` flow:

- Run refresh.
- Run doctor.
- Run MkDocs with `build --clean`.
- Run `cloudflare_config.py`.

## mkdocs_runner.py Temp Patch

`py/mkdocs_runner.py` patches `tempfile.mkdtemp`.

Effect:

- If a caller passes a directory, that directory is respected.
- If a caller does not pass a directory, temp directories are created under `tempfile.gettempdir()`.
- Since `run.py` sets temp environment variables first, this points Python temp output toward `.cache/tmp`.

## Cloudflare Config Generation

`py/cloudflare_config.py` default output target:

- Project name: `old-cp4cpp-com`
- Pages output directory: `./site`
- Headers target: `docs/_headers` and `site/_headers`
- Redirects target: `docs/_redirects` and `site/_redirects`
- Wrangler target: `wrangler.toml`

## CI Flow

`.github/workflows/ci.yml` currently:

- Checks out the repo.
- Sets up Python 3.12.
- Installs `requirements.txt`.
- Runs `python run.py -check`.

There is no deploy command in the current CI workflow.

## Current Gap

`python run.py -check` builds and validates the site, but it does not currently run a deploy-surface guard that blocks nested generated output under `site`.

## Later Implementation Choice

The guard should run after the build because it needs to inspect the final deploy output.

Recommended later sequence:

- `python run.py -check`
- `python py/deploy_guard.py --site-dir site`
- `npx wrangler pages deploy site --project-name=old-cp4cpp-com --branch=main`

If integrated into `run.py`, use a dedicated flag such as:

- `python run.py -deploy-check`

This keeps build validation and deploy validation separate.
