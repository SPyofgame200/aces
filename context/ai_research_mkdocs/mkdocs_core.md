# MkDocs Core

Sources:

- https://www.mkdocs.org/user-guide/configuration/
- https://www.mkdocs.org/user-guide/writing-your-docs/
- https://www.mkdocs.org/dev-guide/plugins/

## What It Is

MkDocs is the static site generator. It reads `mkdocs.yml`, Markdown files under
`docs_dir`, theme files, plugins, Markdown extensions, hooks, and extra assets,
then writes a static `site_dir`.

## Important Core Areas

- `site_name`, `site_url`, `site_description`, `site_author`
- `theme`
- `plugins`
- `markdown_extensions`
- `extra_css`
- `extra_javascript`
- `hooks`
- `validation`
- `nav`
- `docs_dir`
- `site_dir`
- `use_directory_urls`

## Plugin Rule

MkDocs enables `search` by default only when there is no `plugins` section.
Once `plugins` exists, every plugin must be listed explicitly, including
`search`.

CP4CPP already lists `search`, so the core behavior is correct.

## Plugin Lifecycle

MkDocs plugins hook into the build process. The plugin developer docs define
events for config loading, files collection, page reading, Markdown conversion,
template rendering, output writing, and build completion.

Practical meaning:

- plugin order can matter
- plugins that transform Markdown should run before plugins that inspect HTML
- content include plugins may conflict with macro plugins if delimiters overlap
- validation plugins should usually run late or in CI

## Hooks

MkDocs supports hook scripts listed in `hooks`. This repo uses:

- `docs/assets/.hooks/short_link.py`
- `docs/assets/.hooks/GDPR_compliant_fonts.py`
- `docs/assets/.hooks/pymdown_githubish.py`

Hooks are powerful and should be treated like project code, not config comments.
They need tests or at least a smoke build after every change.

## Validation

MkDocs 1.6+ has native validation options for omitted files, absolute links,
unrecognized links, missing nav targets, and related checks.

Current config:

```yaml
validation:
  omitted_files: ignore
  absolute_links: warn
  unrecognized_links: warn
```

Recommendation:

- keep warnings during local authoring
- raise stricter checks in CI once the docs tree is stable
- do not rely only on third-party link plugins for local anchors

## CP4CPP Decision

MkDocs core should remain simple and strict. Put complexity in pages, templates,
or small project scripts only when it reduces repeated author work.

Best next audit:

- verify `mkdocs.yml` generated structure
- check `plugins` order
- check whether `validation` can be stricter in CI
- document every hook script
