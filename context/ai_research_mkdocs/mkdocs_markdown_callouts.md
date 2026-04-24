# markdown-callouts

Sources:

- https://pypi.org/project/markdown-callouts/

## What It Does

`markdown-callouts` is a Python-Markdown extension that provides simpler
callout syntax that renders like admonitions.

Config:

```yaml
markdown_extensions:
  - callouts
```

## Syntax Idea

The plugin supports block-level callouts like:

```text
NOTE: Text here.
```

It also supports collapsible forms.

## CP4CPP Use

Good fit:

- short notes inside lessons
- warnings about edge cases
- quick tips in `fun`
- contest pitfalls

## Risk

CP4CPP already uses Material admonitions heavily. Having both admonition syntax
and callout syntax can confuse contributors.

## Decision

Keep only if it has a clear authoring style rule. Otherwise prefer Material
admonitions because they are standard in this stack.
