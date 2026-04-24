# MkDocs Feature Enablement Jobs

Research date: 2026-04-20.

This file is the active MkDocs feature backlog for ESACVN and CP4CPP. It stays
inside `context/` because the current request is research and planning, not
behavior changes in `mkdocs.yml`.

## Improved Reusable Prompt

Use this prompt when continuing MkDocs feature work:

```text
Read context/ai_research_mkdocs.md,
context/ai_research_mkdocs_checklist.md, and
context/ai_mkdocs_feature_jobs.md.

Work only on the MkDocs feature research track unless I explicitly ask for
implementation. Do not follow unrelated object-detection jobs for this task.

Goal:
Turn the existing MkDocs stack into a deliberate feature system. Find enabled,
disabled, missing, duplicated, risky, and unused features. Then create practical
jobs that can be executed one by one.

Rules:
- inspect local files before recommending a plugin
- verify current plugin facts from primary sources
- prefer MkDocs and Material built-ins before third-party plugins
- do not enable a plugin only because it exists
- require a local test page before promoting a feature to real docs
- separate local, CI, release, offline, and archive builds
- record risks: Windows, MSYS Python, CI, native dependencies, external
  services, reader privacy, build time, and Cloudflare deployment
- write research under context/ unless implementation is explicitly requested
- never copy credential-like URLs
- avoid banned wording and dash characters rejected by the project

For each selected job, use four phases:
1. Planning: define purpose, files, output, limits, and rejection rules.
2. Research: inspect repo files and verify primary sources.
3. Analyze: compare options, decide keep or reject, and explain why.
4. Refine: verify output files, add next jobs, and record unresolved risks.
```

## Local Snapshot

Current MkDocs configuration is split across `yml/` and regenerated into
`mkdocs.yml`.

Important local files:

- `requirements.txt`
- `run.py`
- `mkdocs.yml`
- `yml/plugins_requirement.yml`
- `yml/plugins_auto.yml`
- `yml/plugins_executer.yml`
- `yml/plugins_git.yml`
- `yml/plugins_interface.yml`
- `yml/plugins_navigation.yml`
- `yml/plugins_visualization.yml`
- `yml/plugins_website.yml`
- `yml/plugins_web_scraper.yml`
- `yml/setting_requirement.yml`
- `context/ai_research_mkdocs.md`
- `context/ai_research_mkdocs_checklist.md`

Observed state:

- Many plugins are active already.
- Many useful plugins are commented but not installed.
- Several Material built-ins are active, but `group`, `info`, and `projects`
  were not represented as individual research fragments before this pass.
- The current config already uses env-gated plugins, but it does not yet have a
  clean build-mode model.
- The project has old testing pages with broken links and open syntax warnings,
  so strict quality gates must be staged carefully.
- The current deployment target is the `old.cp4cpp.com` Worker archive, so any
  plugin that changes output paths, assets, redirects, or offline bundles must
  be checked against Cloudflare Workers static assets.

## Decision Rules

Use these labels:

- `KEEP`: enabled and still justified.
- `FIX`: enabled but has a config bug or unclear policy.
- `LAB`: create a small test page first.
- `CI`: enable only in CI or release builds.
- `LATER`: useful but blocked by content maturity.
- `REJECT`: not worth enabling under current goals.

Promotion path:

1. Research fragment exists.
2. Small test page exists under `docs/wiki/testing/` or a future lab folder.
3. Local `python run.py -check` passes.
4. CI build passes.
5. Output is inspected in browser or built HTML.
6. Feature is documented in a local policy note.
7. Only then use it in real public pages.

## Source Register

Primary sources used for this pass:

- Material built-in plugins: https://squidfunk.github.io/mkdocs-material/plugins/
- Material group plugin: https://squidfunk.github.io/mkdocs-material/plugins/group/
- Material info plugin: https://squidfunk.github.io/mkdocs-material/plugins/info/
- Material projects plugin: https://squidfunk.github.io/mkdocs-material/plugins/projects/
- MkDocs plugin guide: https://www.mkdocs.org/dev-guide/plugins/
- MkDocs catalog: https://github.com/mkdocs/catalog
- mkdocs-llms-source: https://pypi.org/project/mkdocs-llms-source/
- mkdocs-llmstxt: https://pypi.org/project/mkdocs-llmstxt/
- mkdocs-exclude-unused-files: https://pypi.org/project/mkdocs-exclude-unused-files/
- mkdocs-table-reader-plugin: https://timvink.github.io/mkdocs-table-reader-plugin/
- mkdocs-print-site-plugin: https://timvink.github.io/mkdocs-print-site-plugin/print_page.html
- mkdocs-git-authors-plugin: https://timvink.github.io/mkdocs-git-authors-plugin/index.html
- mkdocs-rss-plugin: https://guts.github.io/mkdocs-rss-plugin/
- mkdocs-swagger-ui-tag: https://blueswen.github.io/mkdocs-swagger-ui-tag/
- mkdocs-redoc-tag: https://blueswen.github.io/mkdocs-redoc-tag/
- mkdocs-spellcheck: https://pawamoy.github.io/mkdocs-spellcheck/
- mkdocs-code-validator: https://oprypin.github.io/mkdocs-code-validator/
- mkdocs-codecheck: https://pypi.org/project/mkdocs-codecheck/

## Priority Map

P0 means the job protects the build, structure, or future feature work.

P1 means the job can create real site value after P0 is stable.

P2 means the job is useful but depends on future content or project maturity.

## P0 Jobs

### MKD-P0-001: Build The Real Feature Inventory

Status: TODO

Output:

- `context/ai_mkdocs_feature_inventory.md`

Planning:

- List every plugin, Markdown extension, Material feature, extra JS asset, and
  generated file path.
- Separate enabled, commented, installed-only, missing, and rejected items.
- Include the source file that defines each item.
- Exclude unrelated project tracks.

Research:

- Read all `yml/*.yml` files.
- Read `requirements.txt` and `run.py`.
- Compare against `context/ai_research_mkdocs_checklist.md`.
- Verify uncertain plugin keys from primary docs or PyPI.

Analyze:

- Mark each feature as `KEEP`, `FIX`, `LAB`, `CI`, `LATER`, or `REJECT`.
- Identify duplicates, such as multiple diagram systems or multiple PDF paths.
- Identify features that are installed but impossible to use from the current
  config.

Refine:

- Add a compact table with columns: feature, status, config file, install
  package, current risk, next action.
- Add follow-up jobs for any feature that cannot be decided safely.

Acceptance checks:

- Every active plugin in `mkdocs.yml` appears in the inventory.
- Every commented plugin in `yml/` appears in the inventory.
- Every package in `requirements.txt` is mapped to a feature or marked as a
  dependency.

### MKD-P0-002: Fix The Known Config Contradiction List

Status: TODO

Output:

- `context/ai_mkdocs_config_risk_register.md`

Planning:

- Research only unless implementation is requested.
- Collect concrete config contradictions that can break rendering, speed, or CI.

Research:

- Inspect Material navigation features in `yml/setting_requirement.yml`.
- Inspect `build_plantuml`, `glightbox`, `markmap`, `privacy`, and `offline`
  config blocks.
- Re-check current plugin docs for exact key names.

Analyze:

- Record known risks:
  - `navigation.prune` with `navigation.expand`
  - `build_plantuml.render` value that looks like a server URL
  - duplicate `glightbox.skip_classes`
  - many external JS URLs despite privacy and offline goals
  - old broken testing links preventing strict mode
  - Material `typeset` and `projects` deprecation warnings where relevant

Refine:

- For each risk, write one safe patch plan and one no-change fallback.
- Rank by build risk first, reader-facing effect second.

Acceptance checks:

- Every finding has a file path.
- Every recommended fix has a reason and rollback path.
- No config is patched in this job unless explicitly requested.

### MKD-P0-003: Define Build Modes With Material Group

Status: TODO

Output:

- `context/ai_mkdocs_build_modes.md`

Planning:

- Design build modes before changing config.
- Decide which plugins run locally, in CI, in release builds, and in offline
  export builds.

Research:

- Read `mkdocs_material_group.md`.
- Inspect all plugins currently using `enabled: !ENV`.
- Check GitLab CI and Worker deployment assumptions.

Analyze:

- Proposed modes:
  - `LOCAL`: fast authoring, no heavy checks
  - `CI`: normal validation before deploy
  - `RELEASE`: stronger link and asset checks
  - `OFFLINE`: offline plugin, privacy plugin, autozip, no remote-only assets
  - `LAB`: experimental plugins only

Refine:

- Draft a future `group` plugin layout but keep it in context.
- Define which environment variables activate each mode.
- Identify plugins that should never run locally by default.

Acceptance checks:

- Each plugin has exactly one default build-mode recommendation.
- The plan preserves current local `python run.py` workflow.
- The plan does not require new dependencies yet.

### MKD-P0-004: Build The Quality Gate Ladder

Status: TODO

Output:

- `context/ai_mkdocs_quality_gates.md`

Planning:

- Do not turn on strict checks all at once.
- Create a staged quality plan that can handle old archive pages.

Research:

- Inspect current build warnings from `python run.py -check`.
- Review fragments for `htmlproofer`, `linkcheck`, `exclude-unused-files`,
  `spellcheck`, `code-validator`, and MkDocs strict behavior.

Analyze:

- Split gates:
  - Gate 1: build must exit 0
  - Gate 2: generated config and Worker files exist
  - Gate 3: no credential-like strings in config
  - Gate 4: no broken internal links in public pages
  - Gate 5: no unused large media in release output
  - Gate 6: optional spelling and code block validation

Refine:

- Write commands for local and CI checks.
- Mark which checks are advisory and which can fail CI.
- Identify old testing pages that need exclusion or cleanup before strict mode.

Acceptance checks:

- The ladder does not block deploy on old known warnings at step one.
- Every future failing gate has a clear owner and fix direction.

### MKD-P0-005: Define The Plugin Lab Policy

Status: TODO

Output:

- `context/ai_mkdocs_plugin_lab_policy.md`

Planning:

- Prevent random plugin enabling.
- Require isolated demos before real docs usage.

Research:

- Inspect current `docs/wiki/testing/` pages.
- Identify which test pages already produce warnings.
- Decide whether a new `docs/wiki/lab/` or `docs/labs/` path is cleaner.

Analyze:

- Define one lab page per feature family:
  - diagrams
  - tables
  - generated docs
  - metadata and tags
  - export and print
  - LLM distribution
  - OpenAPI

Refine:

- Write acceptance criteria for promoting a plugin from lab to public docs.
- Require screenshot or HTML inspection for visual features.
- Require Cloudflare build check for features that change assets.

Acceptance checks:

- The policy separates experimental pages from public wiki pages.
- The policy includes cleanup rules for failed experiments.

## P1 Jobs

### MKD-P1-001: Navigation Modernization Trial

Status: TODO

Output:

- `context/ai_mkdocs_navigation_decision.md`

Planning:

- Compare current `awesome-pages` against `awesome-nav` and `literate-nav`.
- Do not change navigation yet.

Research:

- Inspect `yml/plugins_navigation.yml` and `yml/toc.yml`.
- Read fragments for `awesome-pages`, `awesome-nav`, and `literate-nav`.
- Verify current primary docs for successor status and plugin keys.

Analyze:

- Decide whether CP4CPP should keep config-owned nav or move more nav control
  into Markdown-owned nav files.
- Evaluate author cost, move safety, generated pages, and old archive needs.

Refine:

- Recommend one of:
  - keep `awesome-pages`
  - migrate to `awesome-nav`
  - use `literate-nav` for selected subtrees
  - keep explicit `nav`

Acceptance checks:

- The decision explains how it handles `cpp`, `doc`, `edu`, `fun`, `gen`,
  `sim`, `tag`, and `yps`.

### MKD-P1-002: Metadata, Tags, And Taxonomy Trial

Status: PARTIAL

Output:

- `context/ai_mkdocs_taxonomy_feature_plan.md`

Progress note 2026-04-20:

- Material tags are now enabled with a controlled allowed list.
- `docs/tags.md` now uses the Material tags listing directive.
- `docs/wiki/lab/.meta.yml` verifies folder-level metadata with Material meta.
- Next work is still needed for a full taxonomy plan.

Planning:

- Use Material `meta` and `tags` only if they support CP4CPP taxonomy instead
  of replacing it.

Research:

- Inspect `.meta.yml` usage if any.
- Inspect existing page front matter.
- Read fragments for Material `meta`, `tags`, `typeset`, and
  `meta-descriptions`.

Analyze:

- Define which metadata is public:
  - topic
  - difficulty
  - prerequisite
  - nav role
  - page maturity
  - language
  - source type
- Define what must not become loose tags.

Refine:

- Produce a draft metadata schema.
- Decide whether Material tags should be enabled for all pages, only blog, or
  selected stable docs.

Acceptance checks:

- The plan distinguishes search tags from CP4CPP knowledge graph nodes.

### MKD-P1-003: Blog, RSS, And Release Notes Plan

Status: TODO

Output:

- `context/ai_mkdocs_blog_release_plan.md`

Planning:

- Decide if the blog is for public posts, changelogs, research logs, or old
  archive notes.

Research:

- Inspect current `docs/blogs/`.
- Read Material blog fragment and `mkdocs_rss.md`.
- Verify RSS plugin requirements: `site_name`, `site_description`, `site_url`,
  and git or metadata dates.

Analyze:

- Decide whether to enable RSS now or later.
- Define categories that do not conflict with CP4CPP tags.
- Separate private research logs from public release notes.

Refine:

- Draft a blog publishing policy and RSS enablement path.
- Include a test checklist for feed output.

Acceptance checks:

- RSS is not recommended until blog posts have stable metadata.

### MKD-P1-004: LLM-Facing Docs Distribution Trial

Status: TODO

Output:

- `context/ai_mkdocs_llm_distribution_decision.md`

Planning:

- Compare `mkdocs-llmstxt`, `mkdocs-llms-source`, and `mkdocs-ask-ai`.
- Avoid reader-facing chatbot UI for now.

Research:

- Read fragments for `mkdocs_llmstxt.md`, `mkdocs_llms_source.md`, and
  `mkdocs_ask_ai.md`.
- Inspect which pages should be excluded: testing, old drafts, private notes,
  generated archives, and large source zips.

Analyze:

- Compare source-first output against HTML-to-Markdown output.
- Decide whether to publish:
  - curated `/llms.txt`
  - selected Markdown page mirrors
  - no full-site text until content is smaller and cleaner

Refine:

- Create a candidate section list for CP4CPP stable docs only.
- Define safety rules for excluding private or low-quality pages.

Acceptance checks:

- The plan has an explicit exclusion list.
- It does not recommend `mkdocs-ask-ai` unless the reader experience goal
  changes.

### MKD-P1-005: Visualization Stack Rationalization

Status: TODO

Output:

- `context/ai_mkdocs_visual_stack_decision.md`

Planning:

- CP4CPP needs diagrams and visual explanations, but too many renderers create
  build risk.

Research:

- Inspect current uses of Mermaid, PlantUML, Kroki, charts, diagrams, markmap,
  glightbox, termage, and custom JS.
- Read related fragments.

Analyze:

- Assign one primary role per renderer:
  - Mermaid: quick local diagrams
  - Kroki: multi-format diagrams
  - PlantUML: UML or sequence diagrams only if config is fixed
  - charts: data plots
  - diagrams: generated architecture diagrams
  - markmap: concept maps only
  - glightbox: viewing images and diagrams
  - termage: terminal screenshots only

Refine:

- Reject duplicate paths unless a content type requires both.
- Define a small test page for each retained renderer.

Acceptance checks:

- Every visual plugin has a clear job.
- The plan addresses offline and external-service risks.

### MKD-P1-006: Reusable Content And Generated Docs Plan

Status: TODO

Output:

- `context/ai_mkdocs_generated_content_plan.md`

Planning:

- Use generation to reduce repeated work without hiding source complexity.

Research:

- Inspect `mkdocs-gen-files`, `mkdocstrings`, `autorefs`,
  `include-markdown`, `macros`, `markdown-exec`, `table-reader`, and Neoteroi.

Analyze:

- Decide which tool owns each job:
  - API reference
  - reusable snippets
  - generated indexes
  - runnable examples
  - data tables
  - cards and timelines

Refine:

- Write a source ownership rule for generated pages.
- Define where generated pages live and how authors debug them.

Acceptance checks:

- The plan prevents generated pages from becoming undocumented magic.

### MKD-P1-007: Print And Offline Export Plan

Status: TODO

Output:

- `context/ai_mkdocs_export_decision.md`

Planning:

- Decide what "downloadable CP4CPP" means before enabling print or PDF
  plugins.

Research:

- Read fragments for `offline`, `privacy`, `autozip`, `print-site`,
  `pdf-export`, and `with-pdf`.
- Inspect generated `ACES.zip`.

Analyze:

- Prefer:
  - static site zip for offline usage
  - print-site only for curated handbook sections
  - PDF plugins only after native dependency tests pass

Refine:

- Draft export variants:
  - old archive zip
  - CP4CPP reference pack
  - printable handbook
  - no full PDF until content and dependencies are stable

Acceptance checks:

- The plan does not recommend all-PDF output for the entire old archive.

### MKD-P1-008: Contributor Credit And Git Metadata Plan

Status: TODO

Output:

- `context/ai_mkdocs_git_metadata_decision.md`

Planning:

- Credit matters, but public identity and CI depth must be handled correctly.

Research:

- Read fragments for `git-revision-date-localized`, `git-authors`, and
  `git-committers`.
- Inspect GitLab CI clone depth and build environment.

Analyze:

- Decide if page-level authors are public or internal.
- Decide whether committers plugin is worth API complexity.
- Decide whether revision date is enough for the archive.

Refine:

- Recommend safe defaults:
  - keep revision date
  - delay authors until contributor policy exists
  - delay committers unless public repo integration is needed

Acceptance checks:

- The plan includes privacy rules for author names and email addresses.

### MKD-P1-009: OpenAPI And Tool Documentation Trial

Status: TODO

Output:

- `context/ai_mkdocs_openapi_tool_docs.md`

Planning:

- Only useful if CP4CPP creates APIs or structured tool interfaces.

Research:

- Read fragments for `mkdocs_swagger_ui_tag.md` and `mkdocs_redoc_tag.md`.
- Search the repo for OpenAPI, Swagger, Redoc, API, generator, and tool docs.

Analyze:

- Decide whether `gen` or future tooling needs OpenAPI docs.
- Compare Swagger UI and Redoc:
  - Swagger UI for interactive internal tool docs
  - Redoc for public read-only API reference

Refine:

- Recommend enabling none, one, or both in a lab only.
- Define a static local spec file test before public usage.

Acceptance checks:

- No live "try it out" is enabled for public static pages by default.

## P2 Jobs

### MKD-P2-001: Internationalization And Versioning Decision

Status: TODO

Output:

- `context/ai_mkdocs_i18n_versioning_decision.md`

Planning:

- Versioning and languages create long-term structure cost.

Research:

- Read fragments for `mkdocs_static_i18n.md` and `mkdocs_mike.md`.
- Inspect current Vietnamese and English content split.

Analyze:

- Decide whether CP4CPP needs:
  - language variants now
  - versioned releases now
  - old archive only
  - no versioning until content stabilizes

Refine:

- Recommend a no-regret path for old archive and future CP4CPP.

Acceptance checks:

- The plan avoids creating language folders without maintenance owners.

### MKD-P2-002: Material Projects And Multi-Project Rejection Review

Status: TODO

Output:

- `context/ai_mkdocs_projects_rejection_note.md`

Planning:

- Re-check whether Material `projects` is useful despite deprecation.

Research:

- Read `mkdocs_material_projects.md`.
- Inspect whether ESACVN archive and CP4CPP should remain separate repos.

Analyze:

- Compare:
  - one repo, one MkDocs project
  - one repo, multiple MkDocs projects
  - separate repos and separate deployments

Refine:

- Keep the rejection if separate deployment remains simpler.

Acceptance checks:

- The decision mentions Material's deprecated status.

### MKD-P2-003: Material Info Debug Utility Plan

Status: TODO

Output:

- `context/ai_mkdocs_info_debug_plan.md`

Planning:

- Use `info` only for bug reports or local reproduction packs.

Research:

- Read `mkdocs_material_info.md`.
- Inspect whether current config or overrides make bug reports difficult.

Analyze:

- Decide whether an `INFO=true` debug mode is worth adding later.

Refine:

- Write a safe usage note for creating reproduction zips without leaking local
  data.

Acceptance checks:

- The plan does not put `info` into default production builds.

## Next Recommended Job

Run `MKD-P0-001: Build The Real Feature Inventory` next.

Reason:

- It is the safest first step.
- It converts the scattered YAML state into one source of truth.
- Every later plugin decision needs that inventory.

## Self-Application Record

Completed in this pass:

- Added missing fragments for Material `group`, `info`, and `projects`.
- Added missing fragments for `mkdocs-llms-source`, `mkdocs-swagger-ui-tag`,
  and `mkdocs-redoc-tag`.
- Added quality-check fragments for `mkdocs-spellcheck`,
  `mkdocs-code-validator`, and `mkdocs-codecheck`.
- Created this feature job queue.
- Kept the work under `context/`.
- Did not modify MkDocs runtime config.
