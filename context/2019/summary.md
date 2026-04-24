# CP4CPP Context 2019 Summary

Research date: 2026-04-19.

This file summarizes the yearly context folder for 2019. It is an index over
existing CP4CPP context and MkDocs ecosystem research, not a replacement for the
original research files.

## Planning

- Year scope: 2019.
- Folder scope: `context/2019/`.
- Required files: `summary.md`, `checklist.md`, `readme.md`, `context.md`, `topics.md`.
- Recent-year rule: annual historical context is enough unless a later task needs monthly detail.
- MkDocs 2.0 rule: treat it as migration risk until stable source-backed evidence changes that status.

## Research

- Local context note: No direct CP4CPP context-writing work is recorded for this year in the current repository snapshot; this folder is historical ecosystem context.
- MkDocs core timeline: Ecosystem growth continues mostly through third-party packages; no new MkDocs core release shown in PyPI for that year.
- Existing year stats: Active categories=api-docs=18, charts=36, code-exec-templating=85, foundation=20, git-info=28, html-css=9, integrations=3, links-refs=17, markdown=17, nav-pages=12, search-toc=4, site-conversion=14, site-management=9, snippets-include=2, theming=49, Decision classes=candidate-governance=9, candidate-visual=19, current-stack=46, defer-heavy-export=14, evaluate-if-needed=27, foundation-watch=20, ignore-theme=32, ignore-unless-needed=154, reject-security-model=2, Packages active this year=70, Release versions tracked this year=323.
- Catalog categories in this year: api-docs=1, charts=3, code-exec-templating=2, git-info=2, links-refs=1, markdown=1, nav-pages=2, site-conversion=1, site-management=1, theming=3.
- Decision classes in this year: candidate-governance=1, defer-heavy-export=1, evaluate-if-needed=2, ignore-theme=3, ignore-unless-needed=10.
- Source files used: `context/ai_research_mkdocs_2000_2025_monthly.md`, `context/ai_research_mkdocs_2026_years.md`, `context/ai_research_mkdocs_2026_catalog.md`, and `context/ai_research_mkdocs_2026_monthly_pypi.json` where relevant.

## Analyze

This is a historical year. Monthly evidence exists in the source timeline where PyPI releases were found.

- Monthly release evidence exists in the source timeline for 2019; annual activity marker: 323.
- Windmill Dark [ignore-theme]
- GitBook [ignore-theme]
- Alabaster [ignore-theme]
- automacdoc [ignore-unless-needed]
- markdownwavedrom [ignore-unless-needed]
- markdown-figcap [ignore-unless-needed]
- pico-8 [ignore-unless-needed]
- codeyaml [ignore-unless-needed]
- markdown-filter [ignore-unless-needed]
- branchcustomization [ignore-unless-needed]
- git-latest-release [ignore-unless-needed]
- abs-to-rel [evaluate-if-needed]

CP4CPP reading:

- Keep the current MkDocs 1.x stack stable unless testing proves a migration path.
- Prefer maintained packages that support CP4CPP's real navs: `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, `yps`.
- Treat old abandoned plugins as lessons, not as install recommendations.
- Treat new AI, MCP, and LLM distribution plugins as candidates only after privacy, ownership, and content-policy checks.
- Treat Zensical as a compatibility research path, not as an automatic rewrite target.

## Refine

Correctness stance:

- Do not say MkDocs has fallen as a fact.
- Say MkDocs 2.0 migration risk when discussing the compatibility break.
- Keep source-backed release data separate from CP4CPP recommendations.
- Re-check this file whenever new MkDocs 2.0, Zensical, Material, or MkDocs Catalog evidence appears.
