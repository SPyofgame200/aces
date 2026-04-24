# CP4CPP Context 2021 Summary

Research date: 2026-04-19.

This file summarizes the yearly context folder for 2021. It is an index over
existing CP4CPP context and MkDocs ecosystem research, not a replacement for the
original research files.

## Planning

- Year scope: 2021.
- Folder scope: `context/2021/`.
- Required files: `summary.md`, `checklist.md`, `readme.md`, `context.md`, `topics.md`.
- Recent-year rule: annual historical context is enough unless a later task needs monthly detail.
- MkDocs 2.0 rule: treat it as migration risk until stable source-backed evidence changes that status.

## Research

- Local context note: No direct CP4CPP context-writing work is recorded for this year in the current repository snapshot; this folder is historical ecosystem context.
- MkDocs core timeline: 1.2, 1.2.1, 1.2.2, 1.2.3
- Existing year stats: Active categories=api-docs=32, blogging=31, charts=66, code-exec-templating=536, foundation=51, git-info=17, html-css=6, i18n-l10n=40, integrations=9, links-refs=34, markdown=17, nav-pages=31, quality=16, search-toc=19, site-conversion=23, site-management=35, snippets-include=26, theming=79, Decision classes=candidate-governance=91, candidate-navigation=9, candidate-visual=12, current-stack=154, defer-heavy-export=9, evaluate-if-needed=41, foundation-watch=51, ignore-theme=24, ignore-unless-needed=671, reject-security-model=6, Packages active this year=102, Release versions tracked this year=1068.
- Catalog categories in this year: api-docs=3, blogging=1, charts=2, html-css=1, i18n-l10n=1, nav-pages=4, quality=2, search-toc=1, site-conversion=3, site-management=2, theming=1.
- Decision classes in this year: candidate-governance=5, defer-heavy-export=2, ignore-theme=1, ignore-unless-needed=12, present-or-researched=1.
- Source files used: `context/ai_research_mkdocs_2000_2025_monthly.md`, `context/ai_research_mkdocs_2026_years.md`, `context/ai_research_mkdocs_2026_catalog.md`, and `context/ai_research_mkdocs_2026_monthly_pypi.json` where relevant.

## Analyze

This is a historical year. Monthly evidence exists in the source timeline where PyPI releases were found.

- Monthly release evidence exists in the source timeline for 2021; annual activity marker: 1068.
- Moonstone [ignore-theme]
- inari [ignore-unless-needed]
- mkdocs-yaarg-plugin [ignore-unless-needed]
- ansible-document [ignore-unless-needed]
- python-mkblog [ignore-unless-needed]
- Lightgallery [ignore-unless-needed]
- Markdown blockdiag [ignore-unless-needed]
- mkdocs-extra-sass-plugin [ignore-unless-needed]
- Mkdocs translations plugin [candidate-governance]
- schema-reader [ignore-unless-needed]
- mkdocs-title-casing-plugin [ignore-unless-needed]
- MkRefs [ignore-unless-needed]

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
