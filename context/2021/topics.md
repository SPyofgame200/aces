# CP4CPP Context 2021 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2021. Use it to decide what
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
- mkdocs-pug [ignore-unless-needed]
- mkdocs-codecheck [candidate-governance]
- Link Checker [candidate-governance]
- tags [ignore-unless-needed]
- mkdocs-with-pdf [defer-heavy-export]
- pdf-export [present-or-researched]
- pdf-with-js [defer-heavy-export]
- mkdocs-versioning [candidate-governance]
- octadocs-adr [candidate-governance]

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

- api-docs=3, blogging=1, charts=2, html-css=1, i18n-l10n=1, nav-pages=4, quality=2, search-toc=1, site-conversion=3, site-management=2, theming=1.

Decision counts:

- candidate-governance=5, defer-heavy-export=2, ignore-theme=1, ignore-unless-needed=12, present-or-researched=1.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
