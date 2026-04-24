# CP4CPP Context 2022 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2022. Use it to decide what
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
- ezlinks [evaluate-if-needed]
- Wikilink Plus [evaluate-if-needed]
- Mdx Truly Sane Lists [evaluate-if-needed]
- Markdown Checklist [evaluate-if-needed]
- mkdocs-simple-hooks [ignore-unless-needed]
- include directory to navigation [ignore-unless-needed]
- localsearch [ignore-unless-needed]
- mkdocs-autozip [present-or-researched]
- mkdocs-yamp [candidate-governance]
- Mdx Include [evaluate-if-needed]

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

- api-docs=2, charts=3, code-exec-templating=1, git-info=1, html-css=1, i18n-l10n=1, integrations=1, links-refs=2, markdown=2, nav-pages=2, search-toc=1, site-conversion=1, site-management=1, snippets-include=1, theming=2.

Decision counts:

- candidate-governance=2, candidate-visual=2, evaluate-if-needed=5, ignore-theme=2, ignore-unless-needed=9, present-or-researched=2.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
