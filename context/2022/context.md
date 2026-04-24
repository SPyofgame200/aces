# CP4CPP Context 2022

Research date: 2026-04-19.

## Planning

This file collects major context for 2022. It should answer what this year
means for CP4CPP's documentation system, MkDocs research, and future migration
work.

## Research

Primary source anchors:

- https://pypi.org/project/mkdocs/
- https://www.mkdocs.org/about/release-notes/
- https://github.com/mkdocs/mkdocs/discussions/4077
- https://squidfunk.github.io/mkdocs-material/blog/2026/02/18/mkdocs-2.0/
- https://zensical.org/compatibility/
- https://github.com/mkdocs/catalog

Core timeline note:

- 1.2.4, 1.3.0, 1.3.1, 1.4.0, 1.4.1, 1.4.2

Annual statistics:

- Active categories=api-docs=45, blogging=23, charts=110, code-exec-templating=305, foundation=27, git-info=20, html-css=12, i18n-l10n=25, integrations=17, links-refs=46, markdown=29, nav-pages=36, quality=8, search-toc=6, site-conversion=10, site-management=68, snippets-include=36, theming=84, Decision classes=candidate-governance=101, candidate-navigation=6, candidate-visual=33, current-stack=193, evaluate-if-needed=73, foundation-watch=27, ignore-theme=27, ignore-unless-needed=436, reject-security-model=11, Packages active this year=115, Release versions tracked this year=907

Catalog and decision context:

- Categories: api-docs=2, charts=3, code-exec-templating=1, git-info=1, html-css=1, i18n-l10n=1, integrations=1, links-refs=2, markdown=2, nav-pages=2, search-toc=1, site-conversion=1, site-management=1, snippets-include=1, theming=2.
- Decisions: candidate-governance=2, candidate-visual=2, evaluate-if-needed=5, ignore-theme=2, ignore-unless-needed=9, present-or-researched=2.

Representative records:

- Windmill: category `theming`, package `mkdocs-windmill`, decision `ignore-theme`.
- CustomMill: category `theming`, package `mkdocs-custommill`, decision `ignore-theme`.
- MkAutoDoc: category `api-docs`, package `mkautodoc`, decision `ignore-unless-needed`.
- mktheapidocs: category `api-docs`, package `mktheapidocs`, decision `ignore-unless-needed`.
- Termage: category `charts`, package `Termage`, decision `present-or-researched`.
- markdown-captions: category `charts`, package `markdown-captions`, decision `candidate-visual`.
- mkdocs-matplotlib: category `charts`, package `mkdocs-matplotlib`, decision `candidate-visual`.
- mkdocs_protobuf: category `code-exec-templating`, package `mkdocs-protobuf`, decision `ignore-unless-needed`.
- git-revision-date: category `git-info`, package `mkdocs-git-revision-date-plugin`, decision `ignore-unless-needed`.
- mkdocs-add-teaser: category `html-css`, package `mkdocs-add-teaser`, decision `ignore-unless-needed`.
- MkDocs Backend for Foliant: category `integrations`, package `foliantcontrib.mkdocs`, decision `ignore-unless-needed`.
- mkdocs-mdpo: category `i18n-l10n`, package `mkdocs-mdpo-plugin`, decision `candidate-governance`.
- ezlinks: category `links-refs`, package `mkdocs-ezlinks-plugin`, decision `evaluate-if-needed`.
- Wikilink Plus: category `links-refs`, package `mdx-wikilink-plus`, decision `evaluate-if-needed`.
- Mdx Truly Sane Lists: category `markdown`, package `mdx-truly-sane-lists`, decision `evaluate-if-needed`.
- Markdown Checklist: category `markdown`, package `markdown-checklist`, decision `evaluate-if-needed`.
- mkdocs-simple-hooks: category `nav-pages`, package `mkdocs-simple-hooks`, decision `ignore-unless-needed`.
- include directory to navigation: category `nav-pages`, package `mkdocs-include-dir-to-nav`, decision `ignore-unless-needed`.
- localsearch: category `search-toc`, package `mkdocs-localsearch`, decision `ignore-unless-needed`.
- mkdocs-autozip: category `site-conversion`, package `mkdocs-autozip`, decision `present-or-researched`.
- mkdocs-yamp: category `site-management`, package `mkdocs-yamp`, decision `candidate-governance`.
- Mdx Include: category `snippets-include`, package `mdx-include`, decision `evaluate-if-needed`.

Month context:

- Annual context only for 2022. Use the source monthly file for deeper month detail if needed.

## Analyze

CP4CPP implications for 2022:

- Preserve useful ecosystem evidence without installing packages only because they exist.
- Give priority to docs clarity, content reuse, navigation control, quality checks, and offline-friendly distribution.
- Treat visual, chart, execution, and AI-doc plugins as higher-risk until they prove educational value.
- Treat MkDocs 2.0 and Zensical research as a compatibility task with tests, not as a belief.

## Refine

Use this file as a yearly memory layer. When adding new context:

- Cite the source file or primary source.
- State whether the evidence is release data, documentation data, or CP4CPP inference.
- Keep generated summaries shorter than the original source files.
- Update `topics.md` when a new theme connects to CP4CPP navs.
