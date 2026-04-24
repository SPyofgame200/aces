# mkdocs-include-markdown-plugin

Sources:

- https://pypi.org/project/mkdocs-include-markdown-plugin/

## What It Does

Includes Markdown files or raw file content into other Markdown pages.

Plugin key:

```yaml
plugins:
  - include-markdown
```

Current CP4CPP config customizes delimiters:

```yaml
include-markdown:
  opening_tag: "{{{!"
  closing_tag: "!}}}"
  rewrite_relative_urls: true
```

## Features

- include Markdown files
- include raw files
- filter included content by start and end delimiters
- rewrite relative URLs
- adjust heading levels
- include local files, URLs, or glob matches
- optional caching for remote content

## Plugin Order

Older docs and package notes warn that include plugins can conflict with macro
plugins. CP4CPP changed delimiters, which reduces overlap with Jinja syntax.

## CP4CPP Use

Good fit:

- reuse intro fragments
- include generated snippets
- reuse C++ templates
- share warning blocks across pages

Risk:

- too many includes make source pages hard to read
- recursive includes can be hard to debug
- remote includes create network-dependent builds

Decision:

- prefer local includes
- avoid remote includes in normal builds
- keep delimiter policy documented
