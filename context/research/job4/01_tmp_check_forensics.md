# site/.tmp_check Forensics

Created: 2026-04-20

## Observed State

`site/.tmp_check` exists under the generated site output.

Measured output:

- File count: 230
- Total bytes: 11,491,838
- Created: 2026-04-17 13:37 local time
- Last written: 2026-04-17 13:43 local time

Top-level shape:

- `about`
- `assets`
- `blogs`
- `css`
- `editorials`
- `home`
- `includes`
- `js`
- `mark-as-read`
- `search`
- `summary`
- `tags`
- `tyrpese`
- `wiki`
- `index.html`
- `objects.inv`
- `sitemap.xml`
- `sitemap.xml.gz`
- `versions.txt`
- `COPYRIGHT_OF_OVERRIDES`

Important absence:

- `site/.tmp_check/_headers` does not exist.
- `site/.tmp_check/_redirects` does not exist.

## Comparison With Current Temp Output

`.cache/tmp/mkdocs_u3x8znk9` exists under the current temp root.

Measured output:

- File count: 232
- Total bytes: 11,485,215
- Created: 2026-04-20 09:59 local time
- Last written: 2026-04-20 09:59 local time

Top-level shape is also a generated site.

Important difference:

- `.cache/tmp/mkdocs_u3x8znk9/_headers` exists.
- `.cache/tmp/mkdocs_u3x8znk9/_redirects` exists.

## Inference

Current repo evidence does not identify a checked script that creates `site/.tmp_check`.

The stronger inference is:

- `site/.tmp_check` is stale or manually produced.
- The current active temp location is `.cache/tmp`.
- A deploy guard is still required because stale generated folders under `site` can be uploaded.

## Why It Matters

The folder is inside `site`, which is the configured Pages output directory.

Impact if uploaded:

- Duplicate generated site output.
- Larger upload.
- Possible stale pages and stale assets.
- Possible stale sitemap and search data.
- Hard-to-review change because `site` is ignored by Git.

## False Positive Risk

The exact producer is unknown.

This job should avoid claiming that current `run.py -check` creates `.tmp_check`. The evidence supports a narrower claim: current checked scripts searched in this pass do not name `.tmp_check`, while the folder currently exists and remains deploy-risky.
