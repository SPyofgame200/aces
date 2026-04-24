# CP4CPP Context 2018 Summary

Research date: 2026-04-19.

This file summarizes the yearly context folder for 2018. It is an index over
existing CP4CPP context and MkDocs ecosystem research, not a replacement for the
original research files.

## Planning

- Year scope: 2018.
- Folder scope: `context/2018/`.
- Required files: `summary.md`, `checklist.md`, `readme.md`, `context.md`, `topics.md`.
- Recent-year rule: annual historical context is enough unless a later task needs monthly detail.
- MkDocs 2.0 rule: treat it as migration risk until stable source-backed evidence changes that status.

## Research

- Local context note: No direct CP4CPP context-writing work is recorded for this year in the current repository snapshot; this folder is historical ecosystem context.
- MkDocs core timeline: 0.17.3, 0.17.4, 0.17.5, 1.0, 1.0.1, 1.0.2, 1.0.3, 1.0.4, 1.0a1, 1.0b1, 1.0rc1
- Existing year stats: Active categories=api-docs=5, charts=17, code-exec-templating=17, foundation=24, git-info=7, html-css=12, integrations=6, links-refs=16, markdown=28, site-conversion=8, site-management=12, snippets-include=20, theming=60, Decision classes=candidate-governance=12, candidate-visual=6, current-stack=49, defer-heavy-export=7, evaluate-if-needed=53, foundation-watch=24, ignore-theme=26, ignore-unless-needed=55, Packages active this year=46, Release versions tracked this year=232.
- Catalog categories in this year: charts=1, markdown=4, site-conversion=1, theming=1.
- Decision classes in this year: evaluate-if-needed=4, ignore-theme=1, ignore-unless-needed=2.
- Source files used: `context/ai_research_mkdocs_2000_2025_monthly.md`, `context/ai_research_mkdocs_2026_years.md`, `context/ai_research_mkdocs_2026_catalog.md`, and `context/ai_research_mkdocs_2026_monthly_pypi.json` where relevant.

## Analyze

This is a historical year. Monthly evidence exists in the source timeline where PyPI releases were found.

- Monthly release evidence exists in the source timeline for 2018; annual activity marker: 232.
- Cluster [ignore-theme]
- markdownmermaid [ignore-unless-needed]
- HEARTBEATS Flavored Markdown [evaluate-if-needed]
- markdown-icons [evaluate-if-needed]
- MarkdownSuperscript [evaluate-if-needed]
- MarkdownSubscript [evaluate-if-needed]
- helm [ignore-unless-needed]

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
