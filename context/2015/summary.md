# CP4CPP Context 2015 Summary

Research date: 2026-04-19.

This file summarizes the yearly context folder for 2015. It is an index over
existing CP4CPP context and MkDocs ecosystem research, not a replacement for the
original research files.

## Planning

- Year scope: 2015.
- Folder scope: `context/2015/`.
- Required files: `summary.md`, `checklist.md`, `readme.md`, `context.md`, `topics.md`.
- Recent-year rule: annual historical context is enough unless a later task needs monthly detail.
- MkDocs 2.0 rule: treat it as migration risk until stable source-backed evidence changes that status.

## Research

- Local context note: No direct CP4CPP context-writing work is recorded for this year in the current repository snapshot; this folder is historical ecosystem context.
- MkDocs core timeline: 0.12.0, 0.12.1, 0.12.2, 0.13.0, 0.13.1, 0.13.2, 0.13.3, 0.14.0
- Existing year stats: Active categories=foundation=24, markdown=5, site-conversion=2, snippets-include=8, theming=3, Decision classes=current-stack=2, defer-heavy-export=2, evaluate-if-needed=11, foundation-watch=24, ignore-theme=3, Packages active this year=13, Release versions tracked this year=42.
- Catalog categories in this year: markdown=2, site-conversion=1, snippets-include=1, theming=2.
- Decision classes in this year: defer-heavy-export=1, evaluate-if-needed=2, ignore-theme=2, present-or-researched=1.
- Source files used: `context/ai_research_mkdocs_2000_2025_monthly.md`, `context/ai_research_mkdocs_2026_years.md`, `context/ai_research_mkdocs_2026_catalog.md`, and `context/ai_research_mkdocs_2026_monthly_pypi.json` where relevant.

## Analyze

This is a historical year. Monthly evidence exists in the source timeline where PyPI releases were found.

- Monthly release evidence exists in the source timeline for 2015; annual activity marker: 42.
- Bootswatch [ignore-theme]
- Bootstrap [ignore-theme]
- PyMdown Extensions [present-or-researched]
- Math extension [evaluate-if-needed]
- mkdocs-pandoc [defer-heavy-export]
- Markdown-Include [evaluate-if-needed]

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
