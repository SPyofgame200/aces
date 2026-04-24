# CP4CPP Context 2026

Research date: 2026-04-19.

## Planning

This file collects major context for 2026. It should answer what this year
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

- Material 9.7.6, Python-Markdown 3.10.2, and PyMdown Extensions 10.21.2 are active. The ecosystem direction shifts toward governance, i18n, AI-readable docs, and build hygiene.

Annual statistics:

- No annual statistics are recorded for this year.

Catalog and decision context:

- Categories: api-docs=4, blogging=1, charts=6, code-exec-templating=5, git-info=3, html-css=2, i18n-l10n=1, integrations=4, links-refs=7, markdown=1, nav-pages=4, quality=2, site-management=5, snippets-include=2, theming=7.
- Decisions: candidate-ai-docs=1, candidate-governance=6, candidate-navigation=2, candidate-visual=1, evaluate-if-needed=5, ignore-theme=6, ignore-unless-needed=16, present-or-researched=17.

Representative records:

- Material for MkDocs: category `theming`, package `mkdocs-material`, decision `present-or-researched`.
- KPN for MkDocs: category `theming`, package `mkdocs-kpn`, decision `ignore-theme`.
- Zettelkasten: category `theming`, package `mkdocs-zettelkasten`, decision `ignore-theme`.
- Simple Blog: category `theming`, package `mkdocs-simple-blog`, decision `ignore-theme`.
- Terminal for MkDocs: category `theming`, package `mkdocs-terminal`, decision `ignore-theme`.
- Dracula: category `theming`, package `mkdocs-dracula-theme`, decision `ignore-theme`.
- Shadcn: category `theming`, package `mkdocs-shadcn`, decision `ignore-theme`.
- mkdocstrings: category `api-docs`, package `mkdocstrings`, decision `present-or-researched`.
- mkdocs-typer2: category `api-docs`, package `mkdocs-typer2`, decision `ignore-unless-needed`.
- mkdocstrings-python: category `api-docs`, package `mkdocstrings-python`, decision `present-or-researched`.
- mkdocstrings-matlab: category `api-docs`, package `mkdocstrings-matlab`, decision `ignore-unless-needed`.
- rss: category `blogging`, package `mkdocs-rss-plugin`, decision `present-or-researched`.
- build-plantuml: category `charts`, package `mkdocs-build-plantuml-plugin`, decision `present-or-researched`.
- kroki: category `charts`, package `mkdocs-kroki-plugin`, decision `present-or-researched`.
- plantuml-markdown: category `charts`, package `plantuml-markdown`, decision `ignore-unless-needed`.
- mkdocs-d2-plugin: category `charts`, package `mkdocs-d2-plugin`, decision `candidate-visual`.
- badges: category `charts`, package `mkdocs-badges`, decision `ignore-unless-needed`.
- Interactive Graph: category `charts`, package `mkdocs-obsidian-interactive-graph-plugin`, decision `ignore-unless-needed`.
- gen-files: category `code-exec-templating`, package `mkdocs-gen-files`, decision `present-or-researched`.
- mkdocs-jupyter: category `code-exec-templating`, package `mkdocs-jupyter`, decision `ignore-unless-needed`.
- Termynal: category `code-exec-templating`, package `termynal`, decision `ignore-unless-needed`.
- placeholder: category `code-exec-templating`, package `mkdocs-placeholder-plugin`, decision `ignore-unless-needed`.
- mkdocs-data-plugin: category `code-exec-templating`, package `mkdocs-data-plugin`, decision `ignore-unless-needed`.
- recently-updated: category `git-info`, package `mkdocs-recently-updated-docs`, decision `ignore-unless-needed`.
- document-dates: category `git-info`, package `mkdocs-document-dates`, decision `ignore-unless-needed`.
- git-revision-date-localized: category `git-info`, package `mkdocs-git-revision-date-localized-plugin`, decision `present-or-researched`.
- enumerate-headings: category `html-css`, package `mkdocs-enumerate-headings-plugin`, decision `present-or-researched`.
- minify-html: category `html-css`, package `mkdocs-minify-html-plugin`, decision `ignore-unless-needed`.
- MkDocs Swagger UI Tag: category `integrations`, package `mkdocs-swagger-ui-tag`, decision `ignore-unless-needed`.
- MkDocs Dependency License Information: category `integrations`, package `mkdocs-licenseinfo`, decision `ignore-unless-needed`.

Month context:

### January 2026

- Status: checked.
- Evidence entries counted: 26.
- Evidence preview: mkdocs-rss-plugin 1.17.8, mkdocs-rss-plugin 1.17.9, mkdocs-alias-plugin 0.10.0, mkdocs-asciinema-player 0.19.1, mkdocs-alias-plugin 0.10.1, mkdocs-asciinema-player 0.20.0, mkdocs-asciinema-player 1.1.0, mkdocs-note 3.1.0, plus 18 more

### February 2026

- Status: checked.
- Evidence entries counted: 36.
- Evidence preview: mkdocs-shadcn 0.9.9, mkdocstrings 1.0.3, mkdocs-note 3.1.1, mkdocstrings-matlab 2.0.1, mkdocstrings-python 2.0.2, mkdocs-alias-plugin 0.10.2, mkdocs-autorefs 1.4.4, mkdocs-obsidian-interactive-graph-plugin 0.3.2, plus 28 more

### March 2026

- Status: checked.
- Evidence entries counted: 49.
- Evidence preview: mkdocs-kroki-plugin 1.3.0, mkdocs-document-dates 3.7.0, mkdocs-material 9.7.4, mkdocs-link-marker 0.3.0, mkdocs-live-edit-plugin 0.4.0, mkdocs-live-edit-plugin 0.4.1, mkdocs-shadcn 0.10.0, mkdocs-shadcn 0.10.1, plus 41 more

### April 2026

- Status: checked through 2026-04-19.
- Evidence entries counted: 23.
- Evidence preview: mkdocs-kroki-plugin 1.3.1, mkdocs-shadcn 0.10.3, mkdocs-typer2 0.2.1, mkdocs-kroki-plugin 1.4.0, mkdocs-kroki-plugin 1.5.0, mkdocs-kroki-plugin 1.5.1, mkdocs-alias-plugin 0.11.1, mkdocs-note 3.1.2, plus 15 more

### May 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### June 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### July 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### August 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### September 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### October 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### November 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot

### December 2026

- Status: future watch month as of 2026-04-19.
- Evidence entries counted: 0.
- Evidence preview: no confirmed 2026 release versions in the refreshed PyPI snapshot


## Analyze

CP4CPP implications for 2026:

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
