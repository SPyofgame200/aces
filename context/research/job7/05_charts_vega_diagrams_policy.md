# Charts Vega And Python Diagrams Policy

## What They Do

Vega and Vega-Lite support interactive data visualizations. `mkdocs-charts-plugin` connects a `vegalite` custom fence to MkDocs. Python Diagrams creates architecture diagrams from Python code.

## Current ESACVN State

Charts:

- `charts` is enabled.
- `vegalite` fence support is configured.
- No `vegalite` fences were found in Markdown source.
- Vega, Vega-Lite, Vega Embed, and the charts plugin script are loaded across generated pages.

Python Diagrams:

- `diagrams` is enabled.
- No `.diagrams.py` files were found under `docs`.

## Source Research

MkDocs Charts plugin documents the `charts` plugin, Vega scripts, Vega-Lite scripts, Vega Embed, and a SuperFences custom fence named `vegalite`. Vega Embed supports interactive views, external or inline specs, and a cleanup method named `finalize`.

MkDocs Diagrams executes `.diagrams.py` files during build because the underlying Diagrams project uses Python code. Its README warns that this means arbitrary code execution for untrusted input.

## Performance Risk

The current charts setup loads a large runtime stack even though current source has no charts. This is a strong candidate for later gating or removal from global loading.

## Correctness Risk

Future chart pages may need Vega runtimes, data files, tooltips, locale settings, and cleanup on instant navigation. Gating must be tested on direct load and Material instant navigation.

## Security And Trust Risk

Python Diagrams is trusted-build-only. It should never execute unreviewed contributor content during public builds.

## Recommendation

Charts:

- Keep the idea.
- Remove or gate global Vega scripts until a real chart page exists.
- Add a small chart fixture later only when there is an educational use case.

Python Diagrams:

- Keep disabled in practice until there is a trusted architecture diagram source.
- Require review rules for `.diagrams.py` before using it.

Decision: charts enable later with page gating, Python Diagrams reject for untrusted content and enable only for trusted internal architecture diagrams.
