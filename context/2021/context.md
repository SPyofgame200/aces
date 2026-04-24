# CP4CPP Context 2021

Research date: 2026-04-19.

## Planning

This file collects major context for 2021. It should answer what this year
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

- 1.2, 1.2.1, 1.2.2, 1.2.3

Annual statistics:

- Active categories=api-docs=32, blogging=31, charts=66, code-exec-templating=536, foundation=51, git-info=17, html-css=6, i18n-l10n=40, integrations=9, links-refs=34, markdown=17, nav-pages=31, quality=16, search-toc=19, site-conversion=23, site-management=35, snippets-include=26, theming=79, Decision classes=candidate-governance=91, candidate-navigation=9, candidate-visual=12, current-stack=154, defer-heavy-export=9, evaluate-if-needed=41, foundation-watch=51, ignore-theme=24, ignore-unless-needed=671, reject-security-model=6, Packages active this year=102, Release versions tracked this year=1068

Catalog and decision context:

- Categories: api-docs=3, blogging=1, charts=2, html-css=1, i18n-l10n=1, nav-pages=4, quality=2, search-toc=1, site-conversion=3, site-management=2, theming=1.
- Decisions: candidate-governance=5, defer-heavy-export=2, ignore-theme=1, ignore-unless-needed=12, present-or-researched=1.

Representative records:

- Moonstone: category `theming`, package `mkdocs-moonstone`, decision `ignore-theme`.
- inari: category `api-docs`, package `inari`, decision `ignore-unless-needed`.
- mkdocs-yaarg-plugin: category `api-docs`, package `mkdocs-yaarg-plugin`, decision `ignore-unless-needed`.
- ansible-document: category `api-docs`, package `ansible-mkdocs`, decision `ignore-unless-needed`.
- python-mkblog: category `blogging`, package `mkblog`, decision `ignore-unless-needed`.
- Lightgallery: category `charts`, package `lightgallery`, decision `ignore-unless-needed`.
- Markdown blockdiag: category `charts`, package `markdown-blockdiag`, decision `ignore-unless-needed`.
- mkdocs-extra-sass-plugin: category `html-css`, package `mkdocs-extra-sass-plugin`, decision `ignore-unless-needed`.
- Mkdocs translations plugin: category `i18n-l10n`, package `mkdocs-translations`, decision `candidate-governance`.
- schema-reader: category `nav-pages`, package `mkdocs-schema-reader`, decision `ignore-unless-needed`.
- mkdocs-title-casing-plugin: category `nav-pages`, package `mkdocs-title-casing-plugin`, decision `ignore-unless-needed`.
- MkRefs: category `nav-pages`, package `mkrefs`, decision `ignore-unless-needed`.
- mkdocs-pug: category `nav-pages`, package `mkdocs-pug`, decision `ignore-unless-needed`.
- mkdocs-codecheck: category `quality`, package `mkdocs-codecheck`, decision `candidate-governance`.
- Link Checker: category `quality`, package `mkdocs-linkcheck`, decision `candidate-governance`.
- tags: category `search-toc`, package `mkdocs-plugin-tags`, decision `ignore-unless-needed`.
- mkdocs-with-pdf: category `site-conversion`, package `mkdocs-with-pdf`, decision `defer-heavy-export`.
- pdf-export: category `site-conversion`, package `mkdocs-pdf-export-plugin`, decision `present-or-researched`.
- pdf-with-js: category `site-conversion`, package `mkdocs-pdf-with-js-plugin`, decision `defer-heavy-export`.
- mkdocs-versioning: category `site-management`, package `mkdocs-versioning`, decision `candidate-governance`.
- octadocs-adr: category `site-management`, package `octadocs-adr`, decision `candidate-governance`.

Month context:

- Annual context only for 2021. Use the source monthly file for deeper month detail if needed.

## Analyze

CP4CPP implications for 2021:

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
