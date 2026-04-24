# mkdocs-extra-sass-plugin

Sources:

- https://pypi.org/project/mkdocs-extra-sass-plugin/

## What It Does

`mkdocs-extra-sass-plugin` compiles Sass or SCSS stylesheets for a MkDocs site.
The documented convention is an `extra_sass` directory with an entry file named
`style.css.sass` or `style.css.scss`.

It uses LibSass through Python bindings.

## Current CP4CPP Status

The plugin is commented out in `mkdocs.yml`.

`run.py` tries to install Sass support as optional:

```text
libsass==0.22.0
mkdocs-extra-sass-plugin==0.1.0
```

If installation fails, setup continues without Sass.

## Findings

The current project comments already identify the core risk: LibSass can fail in
some environments, especially MSYS Python.

The package has an old release history. That matters because Sass tooling and
Python packaging have changed significantly since older LibSass-based workflows
were common.

## Good Uses

- structured theme source files
- variables and partials for large CSS systems
- compiling final CSS from `extra_sass`

## Risks

- native dependency and wheel availability
- old LibSass ecosystem
- setup failures on Windows or MSYS Python
- extra build step for styles that can be precompiled

## Decision

Keep disabled. CP4CPP already has project scripts that regenerate theme assets.
Prefer generated plain CSS in the repository unless Sass becomes a clear
maintenance win and the build environment is controlled.
