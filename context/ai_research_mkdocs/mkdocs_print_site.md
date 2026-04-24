# mkdocs-print-site-plugin

Sources:

- https://timvink.github.io/mkdocs-print-site-plugin/index.html

## What It Does

`mkdocs-print-site-plugin` creates a single page containing the whole site or a
selected part of the site. Readers can print that page or save it as PDF through
the browser.

The documentation warns that `print-site` should be placed near the bottom of
the plugin list so earlier plugins can finish changing the site.

## Current CP4CPP Status

The plugin is commented out:

```yaml
print-site:
  add_to_navigation: false
  print_page_title: 'All-encompassing Competitive Editorial Slayer'
  add_table_of_contents: true
  toc_depth: 6
  enumerate_headings: true
  enumerate_figures: true
  add_cover_page: true
```

## Good Uses

- book-like export
- printable learning paths
- single-file review bundles
- classroom handouts

## Risks

- enormous page size for a large wiki
- diagrams, tabs, and interactive widgets may degrade
- plugin order matters
- current title still uses old ACES wording

## Decision

Potentially useful later for CP4CPP books. Keep disabled until there is a
curated subset to export.
