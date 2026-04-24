# Cloudflare Deploy Surface

Created: 2026-04-20

## Local Cloudflare State

Generated `wrangler.toml`:

```toml
name = "old-cp4cpp-com"
pages_build_output_dir = "./site"
compatibility_date = "2026-04-20"
```

Meaning:

- The Pages project name is `old-cp4cpp-com`.
- The configured Pages output directory is `./site`.
- The compatibility date is generated from the current Cloudflare config script.

## Direct Upload Model

Cloudflare Pages direct upload with Wrangler deploys the selected output directory.

Relevant command shape:

```powershell
npx wrangler pages deploy site --project-name=old-cp4cpp-com --branch=main
```

Deploy risk follows the directory boundary:

- Files inside `site` are candidates for upload.
- Hidden directories under `site` should be treated as upload candidates unless a documented tool exclusion is confirmed.
- Generated temp output under `.cache/tmp` is outside the upload candidate path.

## Limits And Practical Budgets

Cloudflare direct upload documents:

- Wrangler upload method: one folder of assets.
- Wrangler file count limit: 20,000 files.
- Wrangler file size limit: 25 MiB per file.

ESACVN current generated site is below those limits, but the issue is still important because:

- Duplicate output increases upload time.
- Duplicate output can expose stale files.
- Duplicate output hides problems during review because generated `site` is ignored.
- Repeated hidden generated directories can compound over time.

## Headers And Redirects

`py/cloudflare_config.py` writes:

- `site/_headers`
- `site/_redirects`

This means a guard must allow those two top-level files.

It should also verify they exist before deploy because they carry cache and redirect behavior.

## Pages Functions Edge

Cloudflare docs state that when deploying with Wrangler, a `functions` folder can be included based on where the command is run.

Current ESACVN evidence points to a static MkDocs archive. The first deploy guard should therefore focus on static assets and forbidden generated folders. A later job can inspect whether Pages Functions are needed.

## Recommended Rule

Treat `site` as a sealed deploy artifact:

- Generated static files are allowed.
- Cloudflare top-level files are allowed.
- Known temporary and cache folders are forbidden.
- Nested generated-site folders are forbidden.
- Large and debug-only assets are warnings until policy becomes stricter.
