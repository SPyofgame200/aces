# mkdocstrings-python

Sources:

- https://mkdocstrings.github.io/python/

## What It Does

`mkdocstrings-python` is the Python handler for `mkdocstrings`. It uses Griffe
to collect Python source structure, docstrings, annotations, members, and
objects.

## Features

- reads Python source into an object tree
- supports type annotations
- supports recursive module documentation
- supports documented attributes
- supports Google, NumPy, and Sphinx docstring styles
- can render admonitions from Google-style docstrings
- adds TOC entries for documented objects
- can show source code blocks

## Current CP4CPP Config

```yaml
mkdocstrings:
  default_handler: python
  handlers:
    python:
      paths: [src]
      options:
        show_source: false
```

## Practical Advice

`paths: [src]` only works if Python modules are under `src`. If the repo code
lives under `py/` or `aces_module/`, add those paths or move code.

For CP4CPP:

- use Google-style docstrings for maintainability
- keep `show_source: false` unless source display helps learners
- generate API docs only for stable helper APIs

## Risk

If scripts are not import-safe, documentation collection can fail or run code.
Keep side effects out of import-time code.
