# Python-Markdown Extensions

Sources:

- https://python-markdown.github.io/extensions/
- https://squidfunk.github.io/mkdocs-material/setup/extensions/

## What They Are

Python-Markdown extensions add Markdown syntax features before Material or other
plugins style the output.

Current CP4CPP config uses:

- `markdown.extensions.abbr`
- `markdown.extensions.attr_list`
- `markdown.extensions.def_list`
- `markdown.extensions.tables`
- `markdown.extensions.footnotes`
- `markdown.extensions.md_in_html`
- `markdown.extensions.admonition`
- `markdown.extensions.smarty`
- `toc`

## Practical Roles

`abbr`:

- defines abbreviations once and expands tooltips in content

`attr_list`:

- allows attributes on Markdown elements
- required for many Material patterns and custom IDs/classes

`def_list`:

- supports definition-list syntax
- useful for glossary, terms, and compact explanation blocks

`tables`:

- basic Markdown tables
- needed for algorithm comparison and plugin matrices

`footnotes`:

- references without interrupting the main explanation

`md_in_html`:

- allows Markdown inside selected HTML blocks
- useful but should be used sparingly because raw HTML can hurt portability

`admonition`:

- enables `!!! note` style blocks
- works well with Material admonition styles

`smarty`:

- typographic replacements
- CP4CPP disables smart quotes, which is practical for technical content

`toc`:

- generates table of contents and anchors
- current config customizes slugify, depth, and permalink text

## CP4CPP Decision

Keep these extensions. They are stable and necessary for technical writing.

Use `attr_list`, `admonition`, and `toc` carefully because they directly affect
anchors and navigation.
