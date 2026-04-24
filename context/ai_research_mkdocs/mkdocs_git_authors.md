# mkdocs-git-authors-plugin

Sources:

- https://pypi.org/project/mkdocs-git-authors-plugin/

## What It Does

`mkdocs-git-authors-plugin` displays authors for a Markdown page based on local
Git information. It is lighter than API-based committers plugins because it uses
repository history instead of remote platform data.

The source documentation describes it as using authors of surviving lines in the
page, similar to `git blame`.

## Current CP4CPP Status

The plugin is commented out:

```yaml
# - git-authors
```

The local comment says the source is not public yet.

## Good Uses

- low-cost author credit
- contributor visibility without GitHub/GitLab API calls
- local or CI builds with full Git history

## Risks

- shallow CI clones can produce poor data
- rewritten pages can erase historical authorship
- may expose names/emails from Git history
- generated pages need exclusion rules

## Decision

Reasonable later, but keep disabled until CP4CPP has a contributor policy. If
enabled, test with the exact CI checkout depth.
