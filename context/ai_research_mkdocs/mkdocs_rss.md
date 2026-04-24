# mkdocs-rss-plugin

Sources:

- https://pypi.org/project/mkdocs-rss-plugin/

## What It Does

`mkdocs-rss-plugin` creates RSS 2.0 and JSON Feed 1.1 feeds from MkDocs pages.
It can use creation/modification dates from Git history and page metadata.

The documentation requires normal site metadata such as:

- `site_name`
- `site_url`
- `site_description`

## Current CP4CPP Status

The plugin is commented out:

```yaml
rss:
  match_path: blog/posts/.*
  abstract_chars_count: 160
  abstract_delimiter: <!-- more -->
  categories:
    - categories
    - tags
```

## Good Uses

- blog publication
- release notes
- changelog feeds
- subscriber updates when CP4CPP begins publishing regularly

## Risks

- bad feeds if `site_url` or metadata is wrong
- Git date behavior depends on checkout depth
- private drafts must not match feed paths
- feed descriptions need editorial quality

## Decision

Good later. Keep disabled until the blog is active and CP4CPP has a publishing
cadence.
