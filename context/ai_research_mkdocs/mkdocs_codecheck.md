# mkdocs-codecheck

Sources:

- https://pypi.org/project/mkdocs-codecheck/

## What It Does

`mkdocs-codecheck` validates code samples stored as separate files. Its PyPI
description says it was designed for MkDocs-based developer guides and can do
syntax checks or limited execution for selected languages.

## CP4CPP Status

Referenced in old quality-check notes, but not present in current requirements
or active config.

Install name:

```text
mkdocs-codecheck
```

Command use:

```text
mkdocs-codecheck --recurse docs
```

## Practical CP4CPP Use

- Possible fit if CP4CPP stores C++ snippets as separate source files.
- Could support a future snippet test harness outside MkDocs itself.
- Better suited to external code-sample directories than inline Markdown
  examples.

## Risks And Dependencies

- Last PyPI release is old.
- The package description includes "not recommended for production use" even
  though classifiers say stable.
- Language support does not map cleanly to competitive programming C++ needs.
- It may duplicate a custom test harness or `markdown-exec` policy.

## Decision

Reject for now. Prefer a project-owned C++ snippet validation script later. Keep
the fragment only as evidence for why this path lost.
