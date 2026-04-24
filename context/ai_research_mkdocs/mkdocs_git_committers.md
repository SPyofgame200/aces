# mkdocs-git-committers-plugin-2

Sources:

- https://pypi.org/project/mkdocs-git-committers-plugin-2/

## What It Does

`mkdocs-git-committers-plugin-2` adds contributor information for each page. It
uses GitHub or GitLab APIs and can also expose last-commit information in the
template context.

The plugin package name is `mkdocs-git-committers-plugin-2`, but the MkDocs
plugin key remains `git-committers`.

## Current CP4CPP Status

The plugin is commented out:

```yaml
git-committers:
  repository: aces
  branch: main
  enabled: !ENV [CI, false]
```

The local comment says the source repository is not public yet.

## Good Uses

- public contributor credit
- docs governance
- page ownership
- visible maintenance history

## Risks

- API rate limits
- token handling for private repositories
- contributor data can be incomplete for new files
- public author identity may need policy
- local config currently has an incomplete repository name

## Decision

Keep disabled until the repository and contributor policy are public. Prefer
`enabled: !ENV [CI, false]` so local builds do not depend on API calls.
