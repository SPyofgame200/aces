# Risk, Rollback, And Next Jobs

Created: 2026-04-20

## Risk Ranking

P0:

- `site/.tmp_check` exists inside deploy output and looks like a duplicate generated site.
- There is no current deploy guard before a manual Wrangler Pages deploy.

P1:

- `site` is ignored by Git, so stale generated artifacts can exist locally without appearing in review.
- `.cache/tmp` can contain full generated site output, which is acceptable outside deploy output but still needs routine cleanup policy.
- Source maps and large files increase payload size, but source map policy is not decided yet.

P2:

- Empty generated CSS and JavaScript files can be cleaned later.
- Large HTML pages need content governance before hard limits.
- Cloudflare Pages Functions behavior may need a separate review if ESACVN starts using functions.

## Later Implementation Rollback

If a deploy guard blocks valid deploys:

- Disable strict mode first.
- Keep fatal checks limited to known temp folders and nested generated-site shape.
- Preserve warnings for source maps and large files.
- Keep cleanup disabled until detection is trusted.

If cleanup removes a generated temp folder:

- Rebuild with `python run.py -check`.
- Verify `site/_headers` and `site/_redirects`.
- Verify the guard passes.

If cleanup removes something unexpected:

- Stop using apply mode.
- Restore from source or regenerate output if possible.
- Narrow the candidate list to exact paths only.

## Implementation Queue

Later code task 1:

- Add `py/deploy_guard.py` with check-only fatal rules.

Later code task 2:

- Add tests for `.tmp_check`, nested generated-site detector, allowlisted Cloudflare files, and warning behavior.

Later code task 3:

- Add `run.py -deploy-check` that calls the guard.

Later code task 4:

- Add optional cleanup mode after the guard has tests.

Later code task 5:

- Add a CI job that runs `python run.py -check` and then the deploy guard.

## Next Research Job

Job 5:

- Inventory CSS selectors.
- Group styles into base, feature, page, lab, and archive layers.
- Identify empty stylesheets.
- Identify page-specific styles loaded globally.
- Define a safe CSS split plan without breaking Material or custom components.

Job 6:

- Define search index and large-page governance budgets.
- Revisit `wiki/testing` pages and generated HTML size.

Job 7:

- Compare build-time and runtime diagram modes.
- Decide when Mermaid, Markmap, Kroki, PlantUML, Vega, and static SVG are worth loading.
