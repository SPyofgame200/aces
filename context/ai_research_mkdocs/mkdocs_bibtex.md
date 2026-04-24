# mkdocs-bibtex

Sources:

- https://pypi.org/project/mkdocs-bibtex/

## What It Does

`mkdocs-bibtex` adds BibTeX citation support to MkDocs. It can load a BibTeX
file, process citation syntax, and emit bibliography sections.

Older documentation shows options such as:

- `bib_file`
- `bib_dir`
- `bib_command`
- `full_bib_command`
- `csl_file`

## Current CP4CPP Status

The plugin is commented out:

```yaml
bibtex:
  bib_file: "docs/wiki/refs.bib"
```

## Findings

Current PyPI text includes a strong "no longer maintained or updated" notice,
even though release history contains recent releases. Treat the maintenance
status as uncertain and verify before adopting.

The plugin requires Pandoc or pypandoc support for practical use.

## Good Uses

- academic references
- algorithm paper citations
- bibliography pages
- research-heavy CP theory articles

## Risks

- Pandoc dependency
- unclear maintenance state
- citation style complexity
- generated bibliography output can be hard to review

## Decision

Keep disabled until CP4CPP has real citation needs. For now, use plain links,
footnotes, and manually curated reference sections.
