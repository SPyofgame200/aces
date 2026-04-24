# mkdocs-htmlproofer-plugin

Sources:

- https://pypi.org/project/mkdocs-htmlproofer-plugin/

## What It Does

Validates URLs, including anchors, in rendered HTML files.

Plugin key:

```yaml
plugins:
  - htmlproofer
```

## Important Source Note

The PyPI page notes that MkDocs 1.6+ supports native validation of anchors.

## Good Uses

- release builds
- CI link checks
- checking rendered anchors after Material/PyMdown transformations
- catching stale external links when configured to check them

## Risks

- external URL checks can be slow and flaky
- some websites block automated requests
- failing on every external 404 can make CI noisy

## CP4CPP Decision

Keep disabled locally. Use native MkDocs validation first. Add htmlproofer in CI
only if native validation is not enough.

Recommended CI stance:

- validate local links and anchors
- avoid external URL checks by default
- allow a curated exception list
