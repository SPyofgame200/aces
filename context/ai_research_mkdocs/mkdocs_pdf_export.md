# mkdocs-pdf-export-plugin

Sources:

- https://zhaoterryy.github.io/mkdocs-pdf-export-plugin/
- https://pypi.org/project/mkdocs-pdf-export-plugin/

## What It Does

`mkdocs-pdf-export-plugin` exports Markdown pages as PDF files during MkDocs
builds. It uses WeasyPrint and supports PDF-oriented features such as paged CSS.

## Current CP4CPP Status

The plugin is commented out:

```yaml
pdf-export:
  verbose: true
  media_type: print
  enabled_if_env: ENABLE_PDF_EXPORT
  theme_handler_path: theme-handler.py
```

## Requirements

The project documentation lists:

- MkDocs 1.0 or newer
- Python 3.4 or newer
- WeasyPrint

WeasyPrint commonly brings native rendering dependencies.

## Good Uses

- per-page PDF downloads
- printable lesson handouts
- offline packets for classrooms

## Risks

- native dependency complexity
- Material pages may not map cleanly to PDF
- JavaScript-heavy diagrams may not render as expected
- build time can increase sharply

## Decision

Keep disabled. Prefer browser print or `print-site` first. Enable only in CI
behind an environment flag after testing fonts, diagrams, code blocks, and math.
