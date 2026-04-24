# mkdocs-redirects

Sources:

- https://pypi.org/project/mkdocs-redirects/

## What It Does

Creates redirects for moved or renamed pages.

Plugin key:

```yaml
plugins:
  - redirects:
      redirect_maps:
        old.md: new.md
```

## Current CP4CPP Config

```yaml
redirects:
  redirect_maps: {}
```

## CP4CPP Use

Very useful once the public site exists. CP4CPP is likely to rename pages as the
nav model stabilizes, so redirects protect old links.

Good for:

- `es.ac.vn` to `cp4cpp.com` migration
- old ACES page names
- moved wiki pages
- renamed nav pages

## Risk

An empty redirects config adds little value. Bad redirects can mask broken link
problems.

## Decision

Keep the plugin, but start a real redirect map only after URL policy is decided.
