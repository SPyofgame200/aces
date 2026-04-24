# CP4CPP Context 2022 Summary

Research date: 2026-04-19.

This file summarizes the yearly context folder for 2022. It is an index over
existing CP4CPP context and MkDocs ecosystem research, not a replacement for the
original research files.

## Planning

- Year scope: 2022.
- Folder scope: `context/2022/`.
- Required files: `summary.md`, `checklist.md`, `readme.md`, `context.md`, `topics.md`.
- Recent-year rule: annual historical context is enough unless a later task needs monthly detail.
- MkDocs 2.0 rule: treat it as migration risk until stable source-backed evidence changes that status.

## Research

- Local context note: No direct CP4CPP context-writing work is recorded for this year in the current repository snapshot; this folder is historical ecosystem context.
- MkDocs core timeline: 1.2.4, 1.3.0, 1.3.1, 1.4.0, 1.4.1, 1.4.2
- Existing year stats: Active categories=api-docs=45, blogging=23, charts=110, code-exec-templating=305, foundation=27, git-info=20, html-css=12, i18n-l10n=25, integrations=17, links-refs=46, markdown=29, nav-pages=36, quality=8, search-toc=6, site-conversion=10, site-management=68, snippets-include=36, theming=84, Decision classes=candidate-governance=101, candidate-navigation=6, candidate-visual=33, current-stack=193, evaluate-if-needed=73, foundation-watch=27, ignore-theme=27, ignore-unless-needed=436, reject-security-model=11, Packages active this year=115, Release versions tracked this year=907.
- Catalog categories in this year: api-docs=2, charts=3, code-exec-templating=1, git-info=1, html-css=1, i18n-l10n=1, integrations=1, links-refs=2, markdown=2, nav-pages=2, search-toc=1, site-conversion=1, site-management=1, snippets-include=1, theming=2.
- Decision classes in this year: candidate-governance=2, candidate-visual=2, evaluate-if-needed=5, ignore-theme=2, ignore-unless-needed=9, present-or-researched=2.
- Source files used: `context/ai_research_mkdocs_2000_2025_monthly.md`, `context/ai_research_mkdocs_2026_years.md`, `context/ai_research_mkdocs_2026_catalog.md`, and `context/ai_research_mkdocs_2026_monthly_pypi.json` where relevant.

## Analyze

This is a historical year. Monthly evidence exists in the source timeline where PyPI releases were found.

- Monthly release evidence exists in the source timeline for 2022; annual activity marker: 907.
- Windmill [ignore-theme]
- CustomMill [ignore-theme]
- MkAutoDoc [ignore-unless-needed]
- mktheapidocs [ignore-unless-needed]
- Termage [present-or-researched]
- markdown-captions [candidate-visual]
- mkdocs-matplotlib [candidate-visual]
- mkdocs_protobuf [ignore-unless-needed]
- git-revision-date [ignore-unless-needed]
- mkdocs-add-teaser [ignore-unless-needed]
- MkDocs Backend for Foliant [ignore-unless-needed]
- mkdocs-mdpo [candidate-governance]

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
