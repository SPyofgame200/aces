# CP4CPP Context 2019 Topics

Research date: 2026-04-19.

## Planning

This file maps topic variants and connections for 2019. Use it to decide what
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

- Windmill Dark [ignore-theme]
- GitBook [ignore-theme]
- Alabaster [ignore-theme]
- automacdoc [ignore-unless-needed]
- markdownwavedrom [ignore-unless-needed]
- markdown-figcap [ignore-unless-needed]
- pico-8 [ignore-unless-needed]
- codeyaml [ignore-unless-needed]
- markdown-filter [ignore-unless-needed]
- branchcustomization [ignore-unless-needed]
- git-latest-release [ignore-unless-needed]
- abs-to-rel [evaluate-if-needed]
- Tweetable quotes [evaluate-if-needed]
- exclude [ignore-unless-needed]
- mkdocs-nav-enhancements [ignore-unless-needed]
- mkpdfs [defer-heavy-export]
- multiple [candidate-governance]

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

- api-docs=1, charts=3, code-exec-templating=2, git-info=2, links-refs=1, markdown=1, nav-pages=2, site-conversion=1, site-management=1, theming=3.

Decision counts:

- candidate-governance=1, defer-heavy-export=1, evaluate-if-needed=2, ignore-theme=3, ignore-unless-needed=10.

## Refine

Topic rules:

- A topic becomes a CP4CPP task only when it improves learning, maintenance, or reuse.
- A plugin becomes a candidate only when it has maintained primary docs and a clear owner in the project.
- A new MkDocs 2.0 or Zensical finding must update this year's checklist before it changes config.
- Do not copy credential-like URLs from config comments into research files.
