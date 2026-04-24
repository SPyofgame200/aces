# Deploy Guard Contract

Created: 2026-04-20

## Purpose

The deploy guard protects Cloudflare Pages uploads from accidental local generated artifacts.

It should answer one question:

- Is this `site` directory acceptable for upload right now?

## Suggested Later File

- `py/deploy_guard.py`

## Suggested Later Modes

Read-only check:

```powershell
python py/deploy_guard.py --site-dir site
```

Strict check:

```powershell
python py/deploy_guard.py --site-dir site --strict
```

Dry-run cleanup:

```powershell
python py/deploy_guard.py --site-dir site --cleanup-known-temp --dry-run
```

Explicit cleanup:

```powershell
python py/deploy_guard.py --site-dir site --cleanup-known-temp --apply
```

## Fatal Rules

Fail if any of these exist under `site`:

- `.tmp_check`
- `.cache`
- `tmp`
- `temp`
- `__pycache__`
- `.pytest_cache`
- `.mypy_cache`
- `.ruff_cache`
- Any directory whose name starts with `.tmp`

Fail if a nested directory looks like a second generated site.

Suggested detector:

- Directory contains `index.html`.
- Directory contains `search/search_index.json`.
- Directory contains `assets`.
- Directory is not the root `site` directory.

## Warning Rules

Warn for:

- Source map files under `site`.
- Large generated HTML pages.
- Large assets without allowlist.
- Empty CSS or JavaScript files.
- Unexpected dotfiles.
- Nested `sitemap.xml`.
- Nested `objects.inv`.

## Allowlist Rules

Known allowed top-level files:

- `index.html`
- `sitemap.xml`
- `sitemap.xml.gz`
- `objects.inv`
- `versions.txt`
- `COPYRIGHT_OF_OVERRIDES`
- `_headers`
- `_redirects`

Known intentional large content can be allowlisted after review:

- `site/home/download/ACES.zip`

## Output Rules

Fatal finding output should include:

- Severity.
- Path.
- Reason.
- Suggested fix.

Example:

```text
FATAL site/.tmp_check: nested generated site output inside deploy directory. Move validation output to .cache/tmp or remove it with explicit cleanup before deploy.
```

## Exit Code Rules

- Exit `0` when no fatal findings exist.
- Exit `1` when fatal findings exist.
- Exit `1` under `--strict` when warnings exist.
- Exit `2` for guard usage errors.

## Anti-Premature-Optimization Rules

- Do not fail deployment for source maps until debugging policy is decided.
- Do not fail deployment for large educational pages until page budgets are approved.
- Do not fail deployment for intentional downloads without an allowlist review.
- Do fail deployment for nested generated sites because they are accidental output, not content.
