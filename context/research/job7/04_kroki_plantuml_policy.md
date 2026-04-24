# Kroki And PlantUML Policy

## What They Do

Kroki converts text diagrams into image output through an HTTP API. PlantUML converts UML-style text diagrams into image output through local tools or a server.

## Current ESACVN State

Kroki:

- 3 source files contain Kroki fences.
- Generated HTML contains 3 `https://kroki.io/...` image URLs.
- The current plugin config allows PNG and SVG, with Mermaid overridden to PNG.

PlantUML:

- 1 source file contains an inline `plantuml` fence.
- No `.puml` or `.plantuml` source files were found under `docs`.
- `build_plantuml` is enabled with a local render URL and a public PlantUML server setting.
- Existing generated output did not show a visible PlantUML result from the inline fence scan.

## Source Research

Kroki supports many diagram types and offers both public service and self-managed options. The MkDocs Kroki plugin supports a server URL, GET or POST behavior, cache settings, and multiple tag formats. Its docs state that POST caches rendered diagrams and stores downloaded images in the build output, while GET creates URLs pointing to the Kroki server.

PlantUML server docs explain online rendering through encoded URLs and SVG or PNG endpoints. `mkdocs-build-plantuml-plugin` generates image files from a diagram source tree and says inline fenced PlantUML is handled by another plugin.

## Performance Risk

Kroki GET output creates runtime third-party image dependencies. The browser must reach Kroki during page view, and generated pages contain encoded diagram source in URLs.

## Build Reliability Risk

PlantUML rendering can require Java, local tools, or an available render server. Public server fallback can make builds depend on network availability.

## Recommendation

Kroki:

- Use POST mode and local cached output for production if Kroki diagrams become public.
- Keep GET mode only for experiments or local labs.
- Prefer self-managed Kroki or build-time downloaded assets for stable docs.

PlantUML:

- Use `build_plantuml` only for source files under a diagram source tree.
- Move inline testing fences to Kroki PlantUML or a PlantUML Markdown extension only if needed.
- Disable PlantUML build integration later if no real source tree is created.

Decision: keep as candidates for build-time rendering, avoid runtime public-service dependencies.
