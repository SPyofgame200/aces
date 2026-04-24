# PyMdown Extensions

Sources:

- https://facelessuser.github.io/pymdown-extensions/
- https://facelessuser.github.io/pymdown-extensions/extensions/superfences/
- https://facelessuser.github.io/pymdown-extensions/extensions/snippets/
- https://facelessuser.github.io/pymdown-extensions/extensions/arithmatex/
- https://facelessuser.github.io/pymdown-extensions/extensions/highlight/
- https://facelessuser.github.io/pymdown-extensions/extensions/tabbed/
- https://facelessuser.github.io/pymdown-extensions/extensions/tasklist/
- https://facelessuser.github.io/pymdown-extensions/extensions/emoji/

## What It Is

PyMdown Extensions is a large set of Python-Markdown extensions built for richer
technical writing. Material for MkDocs officially recommends many of them.

## High-Value Extensions For CP4CPP

`pymdownx.superfences`:

- nested fenced blocks
- custom fences for `python`, `mermaid`, `vegalite`, `diagram`, `math`
- required by `markdown-exec` and `mkdocs-charts-plugin`

`pymdownx.highlight`:

- central syntax-highlighting configuration
- Pygments support
- line numbers, line spans, language classes, custom Pygments aliases

`pymdownx.snippets`:

- includes reusable snippets
- current config uses `docs/src/.snippets`
- good for repeated CP templates and proof fragments

`pymdownx.arithmatex`:

- math support for MathJax or similar renderers
- current config uses generic mode and `pre` block tag

`pymdownx.tabbed`:

- tabbed content blocks
- useful for C++ vs Python examples, theorem vs implementation, or brute vs
  optimized solution

`pymdownx.details`:

- collapsible blocks
- useful for optional proof, spoilers, and extra derivation

`pymdownx.tasklist`:

- checklists
- useful for roadmaps and learning objectives

`pymdownx.emoji`:

- Material icon integration
- useful for admonition icons and compact visual labels

## Other Enabled Extensions

- `betterem`
- `caret`
- `mark`
- `tilde`
- `striphtml`
- `critic`
- `escapeall`
- `inlinehilite`
- `magiclink`
- `keys`
- `smartsymbols`
- `saneheaders`
- `progressbar`
- `blocks.html`

## Risk Notes

- `escapeall` can change how text is escaped and should be tested with C++ code
- `striphtml` can remove comments or unsafe attributes; good for safety, risky
  if pages depend on custom inline HTML
- `magiclink` may auto-link references in ways that conflict with custom
  project IDs
- `snippets` with `check_paths: true` will fail when snippet paths are wrong,
  which is good for CI but may annoy during drafting

## CP4CPP Decision

PyMdown should remain the main Markdown power layer. Keep the enabled set, but
document authoring patterns so contributors do not invent random syntax.
