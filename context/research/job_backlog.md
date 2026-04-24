# Performance Research Backlog

Date: 2026-04-20
Project: old CP4CPP archive site
Canonical host: old.cp4cpp.com
Legacy workspace name: ESACVN
Scope: research only until implementation is explicitly requested

## Improved Prompt Applied

When the user asks to continue performance research, keep working from accumulated evidence instead of treating the queue as nearly finished. Read `context/research/job_context.md`, this backlog, and the latest completed job. Pick the next job with the highest practical value, create the job artifact and fragments, then update both the context and backlog with new evidence, new risks, and new follow-up work. Every completed job should create more precise work than it consumes: one deeper evidence job, one validation job, one integration job, and one implementation-readiness job when useful.

## Growth Rule

Finished research is not an ending. It creates sharper questions.

- Every job MUST consume earlier measurements and decisions.
- Every job MUST add at least 3 follow-up candidates when it discovers unresolved risk.
- Every job SHOULD split broad risks into smaller measurable jobs.
- Every job SHOULD turn vague improvement ideas into implementation-ready acceptance gates.
- Every job MAY defer low-value branches with a reason.
- Every job MUST avoid busywork that produces no decision, no metric, no validation path, and no implementation value.

## Job Shape

Each future job should keep this shape:

- Planning: goal, inputs, output boundary, non-goals, reuse from previous jobs.
- Evidence: local files, generated output, commands, metrics, and false-positive risks.
- Research: primary sources for claims that depend on external tools or platform behavior.
- Analysis: ranked risks, conflicts, practical decisions, and rejected alternatives.
- Validation: exact checks before and after any future implementation.
- Follow-ups: deeper evidence, validation, integration, and implementation-readiness tasks.

## Current Completed Jobs

- job1: current performance inventory and first risk triage.
- job2: visualization and collapsible baseline.
- job3: JavaScript loading policy and feature gating baseline.
- job4: deploy hygiene baseline.
- job5: CSS critical path baseline.
- job6: search, tags, navigation, and large page baseline.
- job7: diagram, chart, and visual build mode baseline.
- job8: runtime interaction handlers, animations, cursor effects, scroll effects, and accessibility-safe motion policy baseline.
- job9: Cloudflare cache, headers, redirects, Pages Functions, source maps, and preview-domain behavior.
- job10: final performance release plan with measurable budgets, acceptance gates, implementation queue, and rollback plan.
- job11: repeatable visual and runtime marker audit plan.
- job12: page-weight and request-count budgets by page class.

## Active Next Jobs

- job13: build-time cost profile across YAML joining, theme joining, plugin execution, Markdown extensions, minification, and Cloudflare config generation.
- job14: browser validation harness for screenshots, network request capture, console errors, and mobile layout checks.

## Expanded Sequential Backlog

The next jobs are intentionally cumulative. They should be renumbered only if the control file changes.

- job11: build a repeatable visual and runtime marker audit plan for generated HTML, scripts, styles, external URLs, and feature markers.
- job12: define page-weight and request-count budgets for home, article, testing, lab, search, and tag pages.
- job13: profile build-time cost across YAML joining, theme joining, plugin execution, Markdown extensions, minification, and Cloudflare config generation.
- job14: research a browser validation harness for screenshots, network request capture, console errors, and mobile layout checks.
- job15: define real-user performance metrics for old.cp4cpp.com, including LCP, CLS, INP, TTFB, cache hit expectation, and privacy limits.
- job16: design a shared detector-first runtime loader contract for ACES JavaScript features.
- job17: audit Material instant navigation lifecycle compatibility for all custom scripts and plugin-generated scripts.
- job18: audit event listener ownership, cleanup, duplicate listeners, passive listeners, throttling, and teardown rules.
- job19: audit motion safety for parallax, cursor effects, animated bubbles, hover effects, transitions, and reduced-motion handling.
- job20: audit keyboard, focus, pointer, touch, and screen-reader behavior for custom interactions.
- job21: audit consent, analytics scaffolding, mark-as-read state, localStorage usage, and privacy-sensitive runtime behavior.
- job22: audit third-party runtime dependencies, CDN failure behavior, integrity options, local vendoring, and license tracking.
- job23: map CSS ownership by base, vendor, layout, feature, admonition, lab, archive, and page-specific layers.
- job24: audit custom admonition CSS usage and propose bundling, pruning, or classification without losing educational style.
- job25: audit fonts, typography, icon fonts, Twemoji, local font files, preconnects, and text rendering stability.
- job26: audit SVG, icons, logo assets, generated diagrams, unsafe SVG risks, and optimization acceptance gates.
- job27: audit raster images, GIFs, downloads, large archives, lazy-loading behavior, dimensions, and LCP candidates.
- job28: audit code block rendering, syntax highlighting, line numbers, copy/select behavior, Markdown Exec assets, and code-page weight.
- job29: classify Testing Prototype pages into public, lab, archive, fixture, local-only, or removal-later categories.
- job30: audit navigation taxonomy, generated sitemap, tabs, sections, breadcrumbs, placeholders, and dead public routes.
- job31: audit search language strategy for English, Vietnamese, segmentation assets, index size, exclusions, and search quality.
- job32: audit tag taxonomy, allowed tags, tag page value, tag-driven learning flows, and drift prevention.
- job33: audit large-page splitting policy for long tutorials, generated examples, fixture pages, and content reuse.
- job34: audit content media policy for diagrams, images, videos, downloadable packs, external embeds, and lab-only media.
- job35: create a plugin enablement matrix that classifies every configured, installed, commented, and researched MkDocs plugin.
- job36: research Material built-in plugins that overlap current custom behavior, including search, privacy, offline, optimize, tags, social, blog, meta, and typeset.
- job37: research external MkDocs plugin health for maintenance status, release recency, dependencies, and replacement risk.
- job38: define production diagram rendering policy across Mermaid, Markmap, Kroki, PlantUML, Python Diagrams, static SVG, and Draw.io.
- job39: audit metadata, social cards, Open Graph fields, canonical URLs, robots, sitemap, and SEO correctness for old.cp4cpp.com.
- job40: audit offline, privacy, and self-hosting strategy for fonts, scripts, diagrams, analytics, and external learning links.
- job41: audit Cloudflare cache headers by file type, immutable asset naming, HTML cache policy, stale asset risk, and purge needs.
- job42: audit redirects, canonical domains, Pages preview URLs, old cp4cpp domain mapping, and route consistency.
- job43: design deploy guard checks for forbidden paths, nested generated sites, source maps, secret-like strings, and stale build output.
- job44: audit preview-domain behavior and branch deploy safety for Cloudflare Pages.
- job45: audit security headers, CSP feasibility, frame policy, referrer policy, permissions policy, and mixed-content risks.
- job46: audit observability options for deploy logs, Cloudflare analytics, lightweight uptime checks, and performance drift detection.
- job47: build a release-readiness plan that sequences implementation with small reversible patches.
- job48: build a rollback plan for script gating, CSS bundling, nav changes, search changes, and Cloudflare delivery changes.
- job49: build an acceptance test matrix with command checks, generated HTML checks, browser checks, mobile screenshots, and source scans.
- job50: build a post-release audit plan that compares before and after metrics and writes the next research cycle.
- job51: audit pointer-event migration, `touch-action` contracts, and coarse-pointer fallbacks for custom widgets.
- job52: build a site-wide motion inventory and reduced-motion override map for CSS animations, transitions, and smooth scrolling.
- job53: audit header and footer chrome assumptions across layouts, including missing-element guards and runtime DOM rewrites.
- job54: audit HTML cache behavior and stale-content risk across `old.cp4cpp.com`, `old-cp4cpp-com.pages.dev`, and preview aliases.
- job55: define a source-map publishing policy for public assets, deploy guards, and optional Cloudflare Functions debugging.
- job56: audit preview workflow policy across public aliases, Access protection, branch review needs, and canonical redirect boundaries.
- job57: define a machine-readable representative-page manifest and marker manifest for the performance track.
- job58: design a reusable PowerShell audit script contract for generated HTML, external domains, and source-map checks.
- job59: audit historical-baseline drift across completed research jobs and mark which findings are current, historical, or guard-only.
- job60: define page-class request waterfall capture rules for representative pages in browser-based audits.
- job61: create an exception and split-candidate registry for oversized articles, labs, and testing fixtures.
- job62: define remote-resource budgets by host type, separating fonts, libraries, analytics, and remote diagram services.

## Expansion Pools

When a job is completed, add follow-up tasks into these pools if new risks appear.

Evidence expansion:

- Find pages where the metric is worst.
- Find source files that create the metric.
- Find config that causes the source to become generated output.
- Compare current behavior against primary docs.

Validation expansion:

- Add command checks.
- Add generated HTML checks.
- Add browser screenshots.
- Add network request checks.
- Add mobile and reduced-motion checks.

Integration expansion:

- Check interaction with Material instant navigation.
- Check interaction with search and tags.
- Check interaction with Cloudflare Pages.
- Check interaction with lab and testing pages.
- Check interaction with reader experience.

Implementation-readiness expansion:

- Define one small patch.
- Define expected diff boundaries.
- Define rollback path.
- Define failure signs.
- Define acceptance gates.

## Priority Rules

- P0 jobs protect deploy safety, site availability, severe payload waste, or public leakage.
- P1 jobs reduce broad runtime cost, visible page quality issues, or repeated maintenance risk.
- P2 jobs improve long-term maintainability after P0 and P1 risks are controlled.
- Research should prefer jobs that unlock several later jobs.
- Research should avoid cosmetic cleanup until the measured cost or maintenance risk is clear.

## Current High-Value Branches

Runtime branch:

- job16, job17, job18, job19, job20, job21, job22, job51, job52, job53.

Delivery branch:

- job9, job41, job42, job43, job44, job45, job46, job54, job55, job56.

Content governance branch:

- job29, job30, job31, job32, job33, job34.

Assets and CSS branch:

- job23, job24, job25, job26, job27, job28.

Plugin and MkDocs branch:

- job35, job36, job37, job38, job39, job40.

Release branch:

- job10, job47, job48, job49, job50.

Audit infrastructure branch:

- job11, job57, job58, job59.

## Use On Continue

When the user says continue:

- Read `context/research/job_context.md`.
- Read this file.
- Pick the next unfinished job unless the user names a branch.
- Create the job report and fragments.
- Update job context, this backlog, and the research index.
- Add new jobs if the research finds serious unresolved branches.
