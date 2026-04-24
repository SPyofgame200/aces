# mkdocs-swagger-ui-tag

Sources:

- https://blueswen.github.io/mkdocs-swagger-ui-tag/
- https://pypi.org/project/mkdocs-swagger-ui-tag/
- https://github.com/blueswen/mkdocs-swagger-ui-tag

## What It Does

`mkdocs-swagger-ui-tag` embeds Swagger UI in MkDocs pages through a
`swagger-ui` tag. It supports OpenAPI sources from URLs or static files,
multiple Swagger UI blocks on one page, Material dark-mode synchronization, and
local static assets handled by the plugin.

## CP4CPP Status

Referenced in older GitLab CI notes, but not present in the current
`requirements.txt` or active MkDocs plugin config.

Install name:

```text
mkdocs-swagger-ui-tag
```

Config key:

```yaml
plugins:
  - swagger-ui-tag:
      tryItOutEnabled: false
      validatorUrl: none
```

Markdown use:

```html
<swagger-ui src="assets/openapi/tool.json"/>
```

## Practical CP4CPP Use

- Useful if CP4CPP later exposes APIs for generators, datasets, metadata, or
  problem tooling.
- Good for `gen` or internal tool documentation.
- Static asset handling is useful for offline or intranet-like docs.

## Risks And Dependencies

- It is unnecessary if CP4CPP has no OpenAPI specs.
- Interactive "try it out" should be disabled for public static docs unless the
  endpoint is safe.
- Adds JavaScript and iframe output.
- Requires an API documentation policy before enabling.

## Decision

Candidate only for future tool/API docs. Do not enable for the current content
site. If tested, use a static local OpenAPI file and disable live submit
methods.
