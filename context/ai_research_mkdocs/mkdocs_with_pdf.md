# mkdocs-with-pdf

Sources:

- https://pypi.org/project/mkdocs-with-pdf/

## What It Does

`mkdocs-with-pdf` generates a single PDF from a MkDocs repository. It is
inspired by `mkdocs-pdf-export-plugin` and uses WeasyPrint.

Documented features include:

- cover and table of contents
- automatic heading numbering
- heading-level shifting for subpages
- single output PDF

## Current CP4CPP Status

The plugin is commented out with a local note saying it is unusable and no
longer maintained.

The config includes many old ACES strings and PDF options.

## Requirements

The PyPI page lists WeasyPrint and notes that Cairo, Pango, and GDK-PixBuf are
platform-specific dependencies.

## Good Uses

- single book PDF
- archive snapshot
- long offline reading packet

## Risks

- old package
- native dependency cost
- PDF output often diverges from Material web layout
- current config has stale branding and heavy customization

## Decision

Keep disabled. If CP4CPP needs PDF output later, compare `print-site`,
`mkdocs-pdf-export-plugin`, and a dedicated docs-to-book workflow instead of
starting with this plugin.
