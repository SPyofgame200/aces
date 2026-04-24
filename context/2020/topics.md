# CP4CPP Context 2020 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2020. Use it to decide what
future research should become a CP4CPP task.

## Research

Topic variants:

- Core docs stack: MkDocs, Material, Python-Markdown, PyMdown, mkdocstrings.
- Navigation: Material nav features, awesome-nav, literate-nav, section-index, breadcrumbs, redirects.
- Content reuse: include-markdown, gen-files, macros, snippets, same-dir, codeinclude.
- Quality: HTML proofing, spellcheck, required front matter, unused files, code validation.
- Visual learning: PlantUML, Kroki, D2, Mermaid, Markmap, charts, GLightbox, panzoom.
- Publishing: RSS, blog, social cards, meta descriptions, offline bundles, privacy plugin.
- AI and distribution: llms.txt, copy-to-llm, MCP, AI summary, content export.
- Versioning and migration: mike, static i18n, MkDocs 2.0, Zensical compatibility.
- Security and rejection: encryptcontent, remote services, arbitrary code execution, credential-like URLs.

Year-specific records:

- Cinder [ignore-theme]
- mkdocs-theme-topdf [ignore-theme]
- Bootstrap 4 [ignore-theme]
- GitHub [ignore-theme]
- Bootswatch [ignore-theme]
- BOOTSTRAP386 [ignore-theme]
- Ivory [ignore-theme]
- Blogs for MkDocs [ignore-unless-needed]
- MkDocs Img2Fig Plugin [ignore-unless-needed]
- mkdocs-diagrams [present-or-researched]
- pheasant [ignore-unless-needed]
- user-defined-values [ignore-unless-needed]
- bootstrap-tables [ignore-unless-needed]
- add-number [ignore-unless-needed]
- tooltipster-links [evaluate-if-needed]
- Breakless Lists [evaluate-if-needed]
- markdown-del-ins [evaluate-if-needed]
- mkpatcher [evaluate-if-needed]
- KBD Extension [evaluate-if-needed]
- select-files [ignore-unless-needed]
- toc-sidebar [ignore-unless-needed]
- vim-md-tags [ignore-unless-needed]
- mk2pdf-export [defer-heavy-export]
- mkdocs-new-features-notifier [candidate-governance]

## Analyze

Topic connections to CP4CPP navs:

| Topic | CP4CPP Connection | Decision Pressure |
| --- | --- | --- |
| Core docs stack | All navs | Keep stable and pinned. |
| Navigation | `doc`, `edu`, `tag` | Prefer one coherent navigation strategy. |
| Content reuse | `doc`, `edu`, `fun` | Use only when reuse remains inspectable. |
| Quality | All navs | Add checks before content volume grows. |
| Visual learning | `sim`, `edu`, `doc` | Use only when state or structure becomes clearer. |
| Publishing | `identity`, `influence` | Add after real publishing workflow exists. |
| AI distribution | `doc`, `tag`, `yps` | Require privacy and attribution policy. |
| Versioning | All navs | Needed if CP4CPP publishes stable releases. |
| Migration | All navs | Pin, test, compare, then decide. |
| Security | All navs | Reject features that hide risk or secrets. |

Category counts:

- blogging=1, charts=2, code-exec-templating=2, html-css=2, links-refs=1, markdown=4, nav-pages=3, site-conversion=1, site-management=1, snippets-include=2, theming=7.

Decision counts:

- candidate-governance=1, defer-heavy-export=1, evaluate-if-needed=7, ignore-theme=7, ignore-unless-needed=9, present-or-researched=1.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
