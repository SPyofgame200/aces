# mkdocs-build-plantuml-plugin

Sources:

- https://pypi.org/project/mkdocs-build-plantuml-plugin/

## What It Does

`mkdocs-build-plantuml-plugin` renders PlantUML source files into image files
during MkDocs builds or serves.

It is designed for file-based PlantUML sources, not inline Markdown fences. Its
documented model is:

- keep PlantUML source files under a configured input directory
- generate images into an output directory
- reference generated images from Markdown using normal image syntax
- optionally generate light and dark variants when using server rendering

Current published metadata says recent releases require Python 3.10 or newer.
Local rendering also needs Java and PlantUML installed. Server rendering uses an
HTTP PlantUML server.

## Current CP4CPP Config

```yaml
build_plantuml:
  render: 'http://127.0.0.1:8000/'
  bin_path: '/usr/local/bin/plantuml'
  server: 'http://www.plantuml.com/plantuml'
  disable_ssl_certificate_validation: true
  output_format: 'svg'
  diagram_root: 'docs/diagrams'
  output_folder: 'out'
  input_folder: 'src'
  input_extensions: ''
  theme_enabled: true
  theme_folder: "include/themes"
  theme_light: "light.puml"
  theme_dark: "dark.puml"
```

## Findings

The documented `render` value is `server` or `local`. The current value
`http://127.0.0.1:8000/` looks like a server URL placed in the wrong key.

The documented server URL belongs under `server`, not under `render`.

Current config also sets `disable_ssl_certificate_validation: true`. That is
useful for local self-signed services, but it should not be enabled casually for
public or CI builds.

## Good Uses

- architecture diagrams for CP4CPP infrastructure
- diagrams with shared PlantUML includes and themes
- generated SVG diagrams that should be committed or inspected as artifacts
- light and dark diagram variants for Material palettes

## Risks

- remote rendering sends diagram source to an external service
- local rendering needs Java and PlantUML
- `disable_ssl_certificate_validation` weakens transport checks
- inline PlantUML fences are not the purpose of this plugin
- generated files can cause noisy diffs if output is committed

## Decision

Keep only if CP4CPP needs file-based PlantUML diagrams with includes. Fix the
config before relying on it:

```yaml
build_plantuml:
  render: server
  server: http://127.0.0.1:8000/
```

Use a local or self-hosted server for private diagrams.
