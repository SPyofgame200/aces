# mkdocs-redoc-tag

Sources:

- https://blueswen.github.io/mkdocs-redoc-tag/

## What It Does

`mkdocs-redoc-tag` embeds Redoc in MkDocs pages through a `redoc` tag. It reads
OpenAPI specs from URLs or static files and creates iframe-based API reference
pages.

## CP4CPP Status

Not present in project files yet.

Install name:

```text
mkdocs-redoc-tag
```

Config key:

```yaml
plugins:
  - redoc-tag
```

Markdown use:

```html
<redoc src="assets/openapi/tool.json"/>
```

## Practical CP4CPP Use

- Cleaner read-only API reference than Swagger UI for public docs.
- Possible fit for future generator or metadata APIs.
- Simpler public presentation if "try it out" is not wanted.

## Risks And Dependencies

- Duplicates the API-doc role of `mkdocs-swagger-ui-tag`.
- Not useful until CP4CPP has OpenAPI specs.
- Adds iframe and bundled JavaScript output.

## Decision

Candidate after API specs exist. If CP4CPP needs public API reference, compare
Redoc against Swagger UI and enable only one by default.
