# Job 1 - Performance Inventory And Triage

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep analyze the ESACVN MkDocs site for performance issues. Focus on evidence from the local repo, then use primary-source research to judge which findings matter. Create a reusable job system under context/research. For this first iteration, produce a current performance inventory, risk ranking, candidate improvements, validation gates, edge cases, and a next-iteration queue. Avoid immature optimizations by separating high-confidence deploy/runtime risks from ideas that need browser measurement.

## Planning Phase

Goal:

- Build the first reliable performance baseline.
- Identify performance risks that are visible from repo files and generated output.
- Create fragments that future jobs can extend.
- Avoid modifying site behavior during research.

Questions answered:

- What is loaded globally on every page?
- What is large in the generated site?
- Which risks are build-time, deploy-time, runtime, or content-governance risks?
- Which improvements are safe to suggest now, and which require measurement?

## Research Phase

Local evidence came from:

- yml/js.yml
- yml/css.yml
- yml/plugins_requirement.yml
- yml/plugins_website.yml
- yml/plugins_visualization.yml
- yml/plugins_executer.yml
- yml/config_statistic.yml
- docs/_headers
- wrangler.toml
- generated site directory
- custom scripts in docs/assets/javascripts

External sources are recorded in:

- context/research/job1/00_source_register.md

## Analysis Phase

Main finding:

The biggest immediate performance issue is broad global loading. ESACVN has many powerful features enabled, but the current config loads most dependencies everywhere. That makes small pages pay for diagram, chart, math, table, cursor, slider, comparison, markmap, and tooltip features even when the page does not use them.

Second finding:

The generated site includes site/.tmp_check. That directory is nearly the same size as the normal generated site. This is a deploy risk because wrangler.toml points Cloudflare Pages at ./site.

Third finding:

Some optimizations are obvious but still require controlled implementation. For example, removing jQuery looks attractive because only one tiny local script appears to use it, but that should be validated against generated pages and plugin assumptions before removal.

## Ranked Findings

P0:

- site/.tmp_check appears inside site output.
- Heavy scripts are included globally.

P1:

- jQuery is globally included for one small progress meter script.
- Source maps are present in site output.
- Testing pages are deployed and some are very large.
- CDN scripts remain global.
- Analytics scaffolding is generated even when property appears empty.
- High-frequency handlers exist in cursor and interaction scripts.

P2:

- CSS is split into many render-blocking files.
- Some included CSS and JS files are empty.
- Material optimize exists but is disabled.
- Search index is moderate now but will grow with content.

## Suggested Improvement Families

1. Build output hygiene

- Prevent site/.tmp_check from being deployed.
- Add a deploy guard that fails when forbidden directories exist under site.
- Keep temporary validation output outside site.

2. JavaScript feature gates

- Load MathJax only on pages with math.
- Load Vega and Vega-Lite only on pages with charts.
- Load D3 and Markmap only on pages with markmaps.
- Load tablesort only on pages with sortable tables.
- Rewrite progress-bar.js in plain JavaScript before removing jQuery.

3. CSS layers

- Keep a small base stylesheet global.
- Move feature-specific CSS to page-specific or feature-gated loading.
- Remove empty includes after validating no generated template expects them.

4. Content and search governance

- Keep testing pages out of search.
- Consider excluding old testing pages from production navigation or production builds.
- Create a large-page budget before adding more lab pages.

5. Asset handling

- Compress PNGs and GIFs through a controlled image pipeline.
- Keep first-viewport images eager, size-declared, and stable.
- Lazy-load only offscreen images.
- Prefer WOFF2 over TTF where possible.

6. Cloudflare policy

- Cache fingerprinted assets aggressively.
- Avoid immutable caching for unfingerprinted files that may change under the same URL.
- Decide whether source maps should deploy.

## Validation Phase

Validation already done in this research job:

- Confirmed non temporary generated site size and file counts.
- Confirmed site/.tmp_check size and file count.
- Confirmed yml/js.yml loads many global scripts.
- Confirmed yml/css.yml loads many global styles.
- Confirmed jQuery usage appears limited to progress-bar.js.
- Confirmed search excludes wiki/testing/*.
- Confirmed generated output includes source maps.
- Confirmed Cloudflare headers currently apply long immutable cache to /assets, /css, and /js.

Validation required before implementation:

- Run python run.py -check before and after each change.
- Use generated HTML checks for script and stylesheet presence.
- Use a browser performance audit for home, wiki index, one DP article, one lab page, and one testing page.
- Verify pages using math, charts, markmap, Mermaid, glightbox, and tables still work after gating.
- Verify Cloudflare preview deployment excludes temporary build artifacts.

## Edge Cases

- MkDocs copies JS and CSS files from docs_dir even when they are not linked, so removing an include alone may not remove files from output.
- Material instant navigation is currently disabled; future JS lifecycle code should still support document$ if instant navigation returns.
- Privacy plugin can miss dynamically generated URLs because it does not execute scripts.
- Lazy-loading first viewport images can hurt LCP.
- Removing testing pages from production could hide useful experiments if no archive path exists.
- Source maps help debugging but increase deploy weight and expose source structure.
- CDN self-hosting improves reliability but can increase repo or site size if unmanaged.

## Output Fragments

- context/research/job1/00_source_register.md
- context/research/job1/01_current_performance_inventory.md
- context/research/job1/02_build_output_deploy_weight.md
- context/research/job1/03_js_payload_and_execution.md
- context/research/job1/04_css_render_blocking.md
- context/research/job1/05_remote_assets_privacy_offline.md
- context/research/job1/06_search_and_content_weight.md
- context/research/job1/07_images_fonts_downloads.md
- context/research/job1/08_interaction_animation_risks.md
- context/research/job1/09_validation_plan_and_next_jobs.md

## Next Iteration

Job 2 should focus on build output hygiene. The first practical implementation candidate is a deploy guard that prevents site/.tmp_check, source validation folders, or other temporary artifacts from reaching Cloudflare Pages.

