# mkdocstrings

Sources:

- https://mkdocstrings.github.io/

## What It Does

`mkdocstrings` generates API documentation from source code and injects it into
Markdown pages. It is language-agnostic at the core and uses handlers for
specific languages.

Important source fact:

- the docs currently state that mkdocstrings is in maintenance mode

## Key Features

- inline documentation injection in Markdown
- handler-based language support
- cross-references across pages
- cross-site inventory support similar to Sphinx intersphinx
- global and local handler configuration
- Material theme support

## Installation Pattern

For Python:

```bash
pip install "mkdocstrings[python]"
```

or:

```bash
pip install mkdocstrings mkdocstrings-python
```

## CP4CPP Use

Best fit:

- document Python helper scripts in `py/`
- document generator tools and internal APIs
- document any future CP4CPP package code

Weak fit:

- normal CP algorithm articles
- README prose
- pages where manually written explanation is clearer

## Risk

Because mkdocstrings is in maintenance mode, avoid building too much project
infrastructure around advanced mkdocstrings behavior. Use it for API reference,
not as the core writing system.

## Decision

Keep it if `src/` or `py/` code docs matter. Disable or defer if there is no
actual API documentation page yet.
