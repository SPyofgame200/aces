# CP4CPP Context 2019

Research date: 2026-04-19.

## Planning

This file collects major context for 2019. It should answer what this year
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

- Ecosystem growth continues mostly through third-party packages; no new MkDocs core release shown in PyPI for that year.

Annual statistics:

- Active categories=api-docs=18, charts=36, code-exec-templating=85, foundation=20, git-info=28, html-css=9, integrations=3, links-refs=17, markdown=17, nav-pages=12, search-toc=4, site-conversion=14, site-management=9, snippets-include=2, theming=49, Decision classes=candidate-governance=9, candidate-visual=19, current-stack=46, defer-heavy-export=14, evaluate-if-needed=27, foundation-watch=20, ignore-theme=32, ignore-unless-needed=154, reject-security-model=2, Packages active this year=70, Release versions tracked this year=323

Catalog and decision context:

- Categories: api-docs=1, charts=3, code-exec-templating=2, git-info=2, links-refs=1, markdown=1, nav-pages=2, site-conversion=1, site-management=1, theming=3.
- Decisions: candidate-governance=1, defer-heavy-export=1, evaluate-if-needed=2, ignore-theme=3, ignore-unless-needed=10.

Representative records:

- Windmill Dark: category `theming`, package `mkdocs-windmill-dark`, decision `ignore-theme`.
- GitBook: category `theming`, package `mkdocs-gitbook`, decision `ignore-theme`.
- Alabaster: category `theming`, package `mkdocs-alabaster`, decision `ignore-theme`.
- automacdoc: category `api-docs`, package `automacdoc`, decision `ignore-unless-needed`.
- markdownwavedrom: category `charts`, package `mkdocs-wavedrom-plugin`, decision `ignore-unless-needed`.
- markdown-figcap: category `charts`, package `markdown-figcap`, decision `ignore-unless-needed`.
- pico-8: category `charts`, package `pico8-mkdocs-plugin`, decision `ignore-unless-needed`.
- codeyaml: category `code-exec-templating`, package `mkdocs-codeyaml-plugin`, decision `ignore-unless-needed`.
- markdown-filter: category `code-exec-templating`, package `mkdocs-markdown-filter`, decision `ignore-unless-needed`.
- branchcustomization: category `git-info`, package `mkdocs-branchcustomization-plugin`, decision `ignore-unless-needed`.
- git-latest-release: category `git-info`, package `mkdocs-latest-release-plugin`, decision `ignore-unless-needed`.
- abs-to-rel: category `links-refs`, package `mkdocs-abs-rel-plugin`, decision `evaluate-if-needed`.
- Tweetable quotes: category `markdown`, package `markdown-tweetable`, decision `evaluate-if-needed`.
- exclude: category `nav-pages`, package `mkdocs-exclude`, decision `ignore-unless-needed`.
- mkdocs-nav-enhancements: category `nav-pages`, package `mkdocs-nav-enhancements`, decision `ignore-unless-needed`.
- mkpdfs: category `site-conversion`, package `mkpdfs-mkdocs`, decision `defer-heavy-export`.
- multiple: category `site-management`, package `mkdocs-multiple`, decision `candidate-governance`.

Month context:

- Annual context only for 2019. Use the source monthly file for deeper month detail if needed.

## Analyze

CP4CPP implications for 2019:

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
