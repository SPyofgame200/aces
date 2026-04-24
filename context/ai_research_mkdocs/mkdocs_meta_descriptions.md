# mkdocs-meta-descriptions-plugin

Sources:

- https://pypi.org/project/mkdocs-meta-descriptions-plugin/

## What It Does

Generates page meta descriptions from the first paragraph when a page does not
already define a meta description.

The plugin searches introductory content before section headings and strips HTML
to create plain text.

## Current CP4CPP Config

```yaml
meta-descriptions:
  export_csv: false
  quiet: false
  enable_checks: false
  min_length: 50
  max_length: 160
```

## CP4CPP Use

Good fit:

- SEO for public docs
- consistent social previews
- encouraging every page to start with a useful summary paragraph

## Risk

If pages start with decorative text, callouts, or vague intros, generated meta
descriptions will also be weak.

## Decision

Keep it, but add a content rule:

- every important page should start with one clear paragraph that can also work
  as a meta description
