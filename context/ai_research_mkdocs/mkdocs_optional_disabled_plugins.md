# Optional Disabled MkDocs Plugins

This file summarizes disabled candidates that are referenced in local config.
Individual fragments exist for the larger candidates.

## Current Disabled Candidates

- `extra-sass`: native LibSass risk
- `encryptcontent`: static-page password protection risk
- `git-committers`: API and repository visibility risk
- `git-authors`: public author identity risk
- `bibtex`: unmaintained notice and Pandoc dependency
- `enumerate-headings`: useful for reports, noisy for a wiki
- `rss`: good after blog publishing is real
- `pdf-export`: WeasyPrint and native dependency cost
- `print-site`: useful for book-like export, must be ordered late
- `with-pdf`: old WeasyPrint-based single PDF generator
- `drawio-exporter`: archived project and desktop executable dependency
- `mermaid2`: duplicates current Mermaid/Kroki/custom-JS choices
- `mkdocs-video`: local note says there were compatibility problems

## Practical Rule

Do not enable disabled plugins because they sound useful. Enable one only when:

- the exact content need exists
- the plugin has a maintained primary source
- the install path works on Windows and CI
- build output is tested under `mkdocs serve` and `mkdocs build`
- it does not duplicate an existing CP4CPP solution

## Recommended Order Of Evaluation

Highest value:

- `rss` after blog publishing starts
- `print-site` if CP4CPP needs a printable book-like output
- `git-authors` if contributor credit becomes important

Lowest priority:

- `drawio-exporter`
- `with-pdf`
- `extra-sass`
- `encryptcontent`
