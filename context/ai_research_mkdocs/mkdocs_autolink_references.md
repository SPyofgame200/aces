# autolink-references-mkdocs-plugin

Sources:

- https://pypi.org/project/autolink-references-mkdocs-plugin/

## What It Does

Converts configured issue references into links.

Example from docs:

```yaml
plugins:
  - autolink_references:
      autolinks:
        - reference_prefix: AF-
          target_url: https://linear.com/AF-<num>
```

Then `AF-100` becomes a link.

## Current CP4CPP Config

```yaml
autolink_references:
  autolinks:
    - reference_prefix: ACES-<num>
      target_url: https://cp4cpp.com/<num>
```

## Risk

The source docs describe `reference_prefix` as a prefix appended by a number,
such as `AF-`. Current config uses `ACES-<num>` as the prefix, which looks
wrong. The placeholder belongs in `target_url`, not the prefix.

## Recommended Config

```yaml
autolink_references:
  autolinks:
    - reference_prefix: ACES-
      target_url: https://cp4cpp.com/<num>
```

## CP4CPP Use

Useful if CP4CPP has issue IDs, problem IDs, or internal task IDs. Do not use it
for algorithm names or normal topic tags.
