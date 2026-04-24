# mkdocs-macros-plugin

Sources:

- https://mkdocs-macros-plugin.readthedocs.io/en/latest/

## What It Does

`mkdocs-macros-plugin` turns Markdown pages into Jinja2 templates before normal
Markdown rendering. It can use variables, macros, filters, external YAML, and
Python modules.

Plugin key:

```yaml
plugins:
  - macros
```

## Current CP4CPP Config

CP4CPP uses strict undefined variables and custom delimiters:

```yaml
macros:
  on_error_fail: !ENV [MACRO_ERROR_FAIL, false]
  on_undefined: strict
  j2_block_start_string: "{{{%"
  j2_block_end_string: "%}}}"
  j2_variable_start_string: "{{{@"
  j2_variable_end_string: "}}}@"
```

This is a good decision because it avoids conflicts with normal Markdown and
include syntax.

## Good Uses

- reusable concept cards
- nav status blocks
- generated warning labels
- repeated metadata tables
- project constants from `extra`

## Risks

- macros can hide content from plain Markdown readers
- too much logic in docs makes pages hard to review
- strict undefined variables can break drafts

## Decision

Use macros for repeated structure, not for ordinary prose. Keep custom
delimiters and document them for contributors.
