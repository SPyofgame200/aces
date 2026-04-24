# mkdocs-gen-files

Sources:

- https://oprypin.github.io/mkdocs-gen-files/

## What It Does

`mkdocs-gen-files` lets Python scripts generate documentation pages during the
MkDocs build.

## Basic Pattern

Config:

```yaml
plugins:
  - gen-files:
      scripts:
        - docs/assets/generators/aces.py
```

Script:

```python
import mkdocs_gen_files

with mkdocs_gen_files.open("generated/page.md", "w") as f:
    print("# Generated Page", file=f)
```

## CP4CPP Use

Good fit:

- generate topic index pages
- generate nav overview pages
- generate API reference stubs
- generate tables from local structured metadata
- generate algorithm catalog pages
- generate per-tag pages if `tag` data becomes structured

Bad fit:

- content that should be hand-written for clarity
- pages where generation hides authorship or review responsibility

## Risk

Generated docs can make the site harder to debug if source data and generated
output are not clearly connected.

Recommendation:

- keep generator scripts small
- set edit paths when possible
- document generated pages visibly
- test generation in `run.py -check`
