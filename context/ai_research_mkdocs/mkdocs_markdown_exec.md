# Markdown Exec

Sources:

- https://pawamoy.github.io/markdown-exec/
- https://pawamoy.github.io/markdown-exec/usage/

## What It Does

Markdown Exec executes code blocks in Markdown files and injects the output into
the generated page.

It can be configured through PyMdown `superfences` or as a MkDocs plugin. The
docs recommend using the plugin with MkDocs because it can add needed assets.

## Current CP4CPP Use

The config uses:

```yaml
plugins:
  - markdown-exec

markdown_extensions:
  - pymdownx.superfences:
      custom_fences:
        - name: python
          validator: !!python/name:markdown_exec.validator
          format: !!python/name:markdown_exec.formatter
```

## Good Uses

- generate small verified examples
- show output from simple Python scripts
- create reproducible tables or traces
- demonstrate algorithm behavior
- create CP teaching examples that cannot drift from code

## Risks

- executing arbitrary code during documentation build is a security risk
- build output can change based on environment
- slow code blocks can make `mkdocs serve` painful
- shell execution is dangerous if allowed broadly

## CP4CPP Decision

Use Markdown Exec only for trusted repository content. Do not execute user
submitted snippets. Prefer Python examples with fixed seeds and small inputs.

In CI, consider a mode that fails on changed generated output.
